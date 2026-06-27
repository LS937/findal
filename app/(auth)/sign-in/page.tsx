import GradientBackground from "@/components/ui/gradient-background";
import { SignInCard } from "@/modules/authentication/components/SignInCard";
import Image from "next/image";
import React from "react";

function SignInPage() {
  return (
    <main className="flex w-full flex-col items-center justify-center gap-5">
      <h1 className="text-2xl font-bold">Welcome to Findal</h1>

      <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-lg border bg-card/90 p-2 shadow-xl shadow-black/5">
        <div className="grid min-h-136 gap-2 md:grid-cols-[minmax(20rem,0.9fr)_minmax(0,1.1fr)]">
          <div className="flex items-center justify-center px-3 py-8 sm:px-6 lg:px-8">
            <SignInCard />
          </div>
          <div className="rounded-2xl w-[40vw] overflow-hidden">
            <Image src={"/gradient-background.png"} alt="gradient-background" className="h-full w-full object-cover" width={2000} height={2000}/>
          </div>

        </div>
      </div>
    </main>
  );
}

export default SignInPage;
