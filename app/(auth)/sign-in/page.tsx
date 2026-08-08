
import GradientBackground from "@/components/ui/gradient-background";
import { HandwrittenText } from "@/components/ui/handwritten-text";
import { SignInCard } from "@/modules/authentication/components/SignInCard";
import React from "react";
import {Edu_NSW_ACT_Cursive} from "next/font/google"



const findal_font = Edu_NSW_ACT_Cursive({ subsets: ['latin'], weight: "500" })

function SignInPage() {
  return (
    <main className="flex w-full flex-col items-center justify-center gap-5 h-screen">
      <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-lg border bg-card/90 p-2 shadow-xl shadow-black/5">
        <div className="grid min-h-136 gap-2 md:grid-cols-[minmax(20rem,0.9fr)_minmax(0,1.1fr)]">
          <div className="flex items-center justify-center px-3 py-8 sm:px-6 lg:px-8">
            <SignInCard />
          </div>
          <div className="rounded-2xl w-[40vw] overflow-hidden">
            <GradientBackground className="h-full">
              <div className="text-center px-6">
                <HandwrittenText
                  text="Findal"
                  fontClassName={findal_font.className}
                  fontSize={56}
                  color="white"
                  className="mx-auto h-24 w-64 drop-shadow-lg"
                />
              </div>
            </GradientBackground>
          </div>
        </div>
      </div>
    </main>
  );
}

export default SignInPage;