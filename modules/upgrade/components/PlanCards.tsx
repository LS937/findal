"use client"
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { checkout } from '@/lib/auth-client';
import Image from 'next/image';
import React from 'react'
import { toast } from 'sonner';

function PlanCards({user} : {user : any}) {
    const handleCheckout = async () => {
      try {
        await checkout({ slug: "Pro" });
        toast.loading("Redirecting to checkout");
      } catch (error) {
        toast.error("Something went wrong");
      }
    };


  return (
    <div className="w-full flex gap-8 justify-center">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-xl flex flex-col gap-5">
            <Image
              height={400}
              width={900}
              src={"/free-plan.png"}
              alt="free-plan representational image"
              className="rounded-2xl"
            />
            <div className="flex  items-center gap-2">
              <span className="text-3xl">&#x20B9; 0</span>
              {/* <p className="text-xs text-gray-400">
                  INR / month excluding GST
                </p> */}
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Button variant={"default"} disabled>
            {user?.isPro ? "Your previous plan" : "Your current plan"}
          </Button>
          <p>
            <span>&#10003;</span> 3 prompts per day
          </p>
        </CardContent>
      </Card>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-xl flex flex-col gap-5">
            <Image
              height={400}
              width={900}
              src={"/pro-plan.png"}
              alt="pro-plan representational image"
              className="rounded-2xl"
            />
            <div className="flex  items-center gap-2">
              <span className="text-4xl">&#x20B9; 99</span>
              <p className="text-xs text-gray-400">
                INR for 3 months excluding GST
              </p>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Button
            variant={"default"}
            onClick={handleCheckout}
            disabled={user?.isPro}
          >
            {user?.isPro ? "Your current plan" : "Upgrade to Pro"}
          </Button>
          <p>
            <span>&#10003;</span> Higher number of prompts per day
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default PlanCards