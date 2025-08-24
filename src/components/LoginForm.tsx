import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Phone, Lock, MessageSquare } from "lucide-solid"
import { createSignal } from "solid-js"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import Input from "@/components/ui/input"
import { validationStrings } from "@/lib/validation/Abbr"

export function LoginForm() {
  const [phoneNumber, setPhoneNumber] = createSignal("")
  const [password, setPassword] = createSignal("")
  const [otp, setOtp] = createSignal("")
  const [isOtpSent, setIsOtpSent] = createSignal(false)

  const [isPasswordValid, setIsPasswordValid] = createSignal(false)
  const [isPhoneValid, setisPhoneValid] = createSignal(false)
  const [isOtpValid, setOtpValid] = createSignal(false)

  const [waiting, setWaiting] = createSignal(false)

  const handleSendOtp = async () => {
    if (!phoneNumber()) return
    // Simulate OTP sending
    setWaiting(true)
    await new Promise(res => setTimeout(res, 5000))
    setWaiting(false)
    setIsOtpSent(true)
    console.log("OTP sent to:", phoneNumber())
  }

  const handlePasswordLogin = async (e: any) => {
    e.preventDefault()
    if (!phoneNumber() || !password()) return
    setWaiting(true)
    await new Promise(res => setTimeout(res, 5000))
    setWaiting(false)
    console.log("Password login:", { phoneNumber: phoneNumber(), password: password() })
  }

  const handleOtpLogin = async (e: any) => {
    e.preventDefault()
    if (!phoneNumber() || !otp()) return
    setWaiting(true)
    await new Promise(res => setTimeout(res, 5000))
    setWaiting(false)
    console.log("OTP login:", { phoneNumber: phoneNumber(), otp: otp() })
  }

  return (
    <Card class="w-full">
      <CardHeader>
        <CardTitle class="text-center">ورود</CardTitle>
      </CardHeader>
      <CardContent class="space-y-6">
        {/* Phone Number Input */}
        <div class="space-y-2">
          <Label >شماره تلفن</Label>
          <div class="relative">
            <Phone class="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="phone"
              type="tel"
              placeholder="0912000000"
              bind={[phoneNumber, setPhoneNumber]}
              onValidChange={setisPhoneValid}
              validate="length-11 number startsWith-[09] required"
              class="pr-10 text-right"
              dir="ltr"
            />
          </div>
        </div>

        {/* Authentication Method Tabs */}
        <Tabs class="w-full" defaultValue="password">
          <TabsList class="grid w-full grid-cols-2">
            <TabsTrigger value="password" class="flex items-center gap-2">
              <Lock class="h-4 w-4" />
              رمز عبور
            </TabsTrigger>
            <TabsTrigger value="otp" class="flex items-center gap-2">
              <MessageSquare class="h-4 w-4" />
              کد تایید
            </TabsTrigger>
          </TabsList>

          {/* Password Login */}
          <TabsContent value="password" class="space-y-4">
            <form onSubmit={handlePasswordLogin} class="space-y-4">
              <div class="space-y-2">
                <Label >رمز عبور</Label>
                <div class="relative">
                  <Lock class="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="رمز عبور خود را وارد کنید"
                    bind={[password, setPassword]}
                    validate={validationStrings.password}
                    onValidChange={setIsPasswordValid}
                    class="pr-10"
                  />
                </div>
              </div>
              <Button type="submit" class="w-full" disabled={!isPhoneValid() || !isPasswordValid()} isWaiting={waiting}>
                ورود با رمز عبور
              </Button>
            </form>
          </TabsContent>

          {/* OTP Login */}
          <TabsContent value="otp" class="space-y-4">
            {!isOtpSent() ? (
              <div class="space-y-4">
                <p class="text-sm text-muted-foreground">بعد از وارد کردن شماره خود، دکمه پایین را بزنید</p>
                <Button onClick={handleSendOtp} class="w-full" disabled={!isPhoneValid()} isWaiting={waiting}>
                  ارسال کد تایید
                </Button>
              </div>
            ) : (
              <form onSubmit={handleOtpLogin} class="space-y-4">
                <div class="space-y-2">
                  <Label >کد تایید</Label>
                  <div class="relative">
                    <MessageSquare class="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="otp"
                      type="text"
                      placeholder="کد ۶ رقمی را وارد کنید"
                      bind={[otp, setOtp]}
                      onValidChange={setOtpValid}
                      validate="length-6 required"
                      class="pr-10 text-center"
                      noErrorEmit
                      maxLength={6}
                      dir="ltr"
                    />
                  </div>
                  <p class="text-xs text-muted-foreground">کد به {phoneNumber()} ارسال شد</p>
                </div>
                <div class="flex gap-2">
                  <Button type="submit" class="flex-1" disabled={!isOtpValid()} isWaiting={waiting} >
                    تایید و ورود
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setIsOtpSent(false)}>
                    بازگشت
                  </Button>
                </div>
              </form>
            )}
          </TabsContent>
        </Tabs>

        {/* Additional Options */}
        <div class="text-center space-y-2">
          <Button variant="link" class="text-sm">
            رمز عبور خود را فراموش کرده‌اید؟
          </Button>
          <p class="text-xs text-muted-foreground">
            حساب کاربری ندارید؟{" "}
            <Button variant="link" class="text-xs p-0 h-auto">
              ثبت نام
            </Button>
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
