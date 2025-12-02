import { Button } from "@/components/ui/button";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Roles } from "/Users/adhamrashidov/Downloads/CRM-sytem/src/common/enum/roles.enum.ts";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
// import { Checkbox } from "@/components/ui/checkbox";
import { PasswordInput } from "@/components/ui/password-input";
import { UseLogin } from "./service/useLogin";
import { Spinner } from "@/components/ui/spinner";
import Cookie from "js-cookie";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import type { IErrorResponse } from "./types";

const RoleValues = Object.values(Roles) as [string, ...string[]];

const RolesSchema = z.enum(RoleValues);

const formSchema = z.object({
  username: z
    .string()
    .min(2, "Kamida 2 ta harf bo'lishi kerak")
    .max(50, "Maximal 50 ta harfdan oshmasligi kerak")
    .regex(/^[a-zA-Z0-9_]+$/, "Faqat harf, raqam va _ ishlatish mumkin"),
  password: z
    .string()
    .min(8, "Uzunlik: Kamida 8 ta belgi bo'lishi kerak")
    .superRefine((val, ctx) => {
      if (!/[A-Z]/.test(val)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Katta harf: Kamida 1 ta katta harf (A-Z) bo'lishi kerak",
        });
      }
      if (!/[a-z]/.test(val)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Kichik harf: Kamida 1 ta kichik harf (a-z) bo'lishi kerak",
        });
      }
      if (!/[0-9]/.test(val)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Raqam: Kamida 1 ta raqam (0-9) bo'lishi kerak",
        });
      }
      const specialCharsRegex = /[!@#$%^&*()_+}{":?><,.\/]/;
      if (!specialCharsRegex.test(val)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message:
            "Maxsus belgi: Kamida 1 ta maxsus belgi (!@#$%...) bo'lishi kerak",
        });
      }
    }),
  //   rememberMe: z.boolean().default(false).optional(),
  role: RolesSchema.optional(),
});

export type FormValues = z.infer<typeof formSchema>;

export const Login = () => {
  const { mutate, isPending } = UseLogin();
  const navigate = useNavigate();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "adham",
      password: "Adham123!",
      //   rememberMe: false,
      role: "ADMIN",
    },
  });

  const onSubmit = (data: FormValues) => {
    mutate(data, {
      onSuccess: (res) => {
        Cookie.set("token", res.data.token);
        Cookie.set("role", res.data.user.role.toLowerCase());
        toast.success(res.message.uz, {
          position: "top-center",
          style: {
            color: "green",
          },
        });
        navigate(`/app/${res.data.user.role.toLowerCase()}`);
      },
      onError: (error: IErrorResponse) => {
        const errorMessage = error?.message || "Xatolik yuz berdi";

        toast.error(errorMessage, {
          position: "top-center",
          style: {
            color: "#FF0000",
          },
        });
      },
    });
  };

  return (
    <div className="fixed bg-sidebar-ring inset-0 flex items-center justify-center">
      <Button className="absolute right-5 top-5 shadow-lg" variant="secondary">
        Sign Up
      </Button>
      <div className="w-[500px] bg-muted shadow-xl rounded-lg p-6">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-[30px]"
          >
            <FormField
              control={form.control}
              name="role"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Role</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ADMIN">Admin</SelectItem>
                        <SelectItem value="TEACHER">Teacher</SelectItem>
                        <SelectItem value="STUDENT">Student</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <FormControl>
                    <Input placeholder="enter your username" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>password</FormLabel>
                  <FormControl>
                    <PasswordInput
                      placeholder="enter your password"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* <FormField
              control={form.control}
              name="rememberMe"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <FormLabel className="font-normal cursor-pointer">
                    Remember me
                  </FormLabel>
                </FormItem>
              )}
            /> */}

            <Button className="w-full" type="submit">
              {isPending ? <Spinner /> : ""}Submit
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
};
