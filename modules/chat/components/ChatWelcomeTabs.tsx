"use client"
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Separator } from '@/components/ui/separator';
import { ArchiveIcon, CalendarPlusIcon, ClockIcon, ListFilterIcon, MailCheckIcon, MoreHorizontalIcon, TagIcon, Trash2Icon, Sparkles, GitCompare, BadgeIndianRupee, BrainCircuit } from 'lucide-react';
import React, { useState } from 'react'

function ChatWelcomeTabs({onHandleSelectedMessage} : {onHandleSelectedMessage : any}) {
  const iconMap: { [key: string]: React.ReactNode } = {
    Sparkles: <Sparkles />,
    GitCompare: <GitCompare />,
    BadgeIndianRupee: <BadgeIndianRupee />,
    BrainCircuit: <BrainCircuit />,
  };

  const starterCategories = [
    {
      title: "Recommendations",
      icon: "Sparkles", // lucide-react
      prompts: [
        "Suggest the best laptop under ₹80,000 for coding and light gaming",
        "Which smartphone should I buy under ₹30,000 for camera and battery?",
        "Recommend wireless earbuds under ₹5,000 with best sound quality",
        "Best tablet for students under ₹40,000 for note-taking and media",
        "Suggest a gaming laptop under ₹1.2 lakh with good thermals",
      ],
    },
    {
      title: "Compare",
      icon: "GitCompare", // lucide-react
      prompts: [
        "Compare iPhone 13 vs iPhone 14 — which is better value?",
        "Samsung S21 FE vs OnePlus 11R for long-term usage",
        "MacBook Air M1 vs M2 for coding and college work",
        "Boat vs Realme earbuds under ₹3,000 — which is better?",
        "Gaming laptop vs normal laptop for engineering students",
      ],
    },
    {
      title: "Best Value",
      icon: "BadgeIndianRupee", // lucide-react
      prompts: [
        "Best performance phone under ₹20,000 right now",
        "Top laptops under ₹60,000 with best specs for the price",
        "Best budget gaming setup under ₹1 lakh",
        "Most value-for-money smartwatch under ₹10,000",
        "Best monitor under ₹15,000 for productivity",
      ],
    },
    {
      title: "Guidance",
      icon: "BrainCircuit", // lucide-react
      prompts: [
        "I am a college student — what laptop should I buy for 4 years?",
        "I travel a lot — which phone should I choose for battery and durability?",
        "I do video editing — what specs should I prioritize in a laptop?",
        "I play BGMI and also need good battery — suggest a phone",
        "Help me choose between performance and battery for my use case",
      ],
    },
  ];

  return (
    <div className="flex flex-row gap-4">
      {starterCategories.map((category) => (
        <DropdownMenu key={category.title}>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size={"sm"} aria-label="More Options" className='text-xs focus-visible:ring-0 focus-visible:border-border'>
              <span>{iconMap[category.icon]}</span> {category.title}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[35vw]">
            <DropdownMenuGroup>
              {category.prompts.map((message, index) => (
                <div key={index}>
                  <DropdownMenuItem className='text-xs' onSelect={() => onHandleSelectedMessage(message)}>{message}</DropdownMenuItem>
                  {index < category.prompts.length - 1 && (
                    <DropdownMenuSeparator />
                  )}
                </div>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      ))}
    </div>
  );
}

export default ChatWelcomeTabs