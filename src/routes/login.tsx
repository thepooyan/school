import { LoginForm } from "@/components/LoginForm"

const login = () => {
  return (
    <div class="min-h-screen flex items-center justify-center bg-background p-4" dir="rtl">
      <div class="w-full max-w-md">
        <div class="text-center mb-8">
          <h1 class="text-3xl font-bold text-foreground">خوش آمدید</h1>
          <p class="text-muted-foreground mt-2">وارد حساب کاربری خود شوید</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}

export default login
