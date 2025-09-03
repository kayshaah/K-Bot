// src/components/ui/app-sidebar.tsx
"use client";

import { Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarSeparator, SidebarTrigger, SidebarMenuSub, SidebarMenuSubItem, SidebarMenuSubButton } from "./sidebar";
import { Book, BotMessageSquare, Code, Folder, MessageSquare, Search, Settings } from "lucide-react";
import Link from "next/link";
import { Button } from "./button";

const OpenAILogo = () => (
    <svg width="24" height="24" viewBox="0 0 41 41" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
      <path d="M35.7917 14.5417C35.7917 13.9312 35.5412 13.3444 35.1011 12.9043C34.661 12.4642 34.0741 12.2137 33.4635 12.2137C32.853 12.2137 32.2662 12.4642 31.8261 12.9043C31.386 13.3444 31.1354 13.9312 31.1354 14.5417V15.4245C29.6191 14.288 27.8188 13.5677 25.8854 13.3417V12.2135C25.8854 11.603 25.6349 11.0162 25.1948 10.5761C24.7547 10.136 24.1678 9.88543 23.5573 9.88543C22.9468 9.88543 22.36 10.136 21.92 10.5761C21.4798 11.0162 21.2292 11.603 21.2292 12.2135V13.3417C19.2957 13.5677 17.4954 14.288 16.0073 15.4245V10.0833C16.0073 9.47278 15.7568 8.88596 15.3167 8.44585C14.8766 8.00574 14.2897 7.75522 13.6792 7.75522C13.0687 7.75522 12.4818 8.00574 12.0417 8.44585C11.6016 8.88596 11.351 9.47278 11.351 10.0833V20.5C11.351 21.1105 11.6016 21.6973 12.0417 22.1374C12.4818 22.5775 13.0687 22.8281 13.6792 22.8281C14.2897 22.8281 14.8766 22.5775 15.3167 22.1374C15.7568 21.6973 16.0073 21.1105 16.0073 20.5V17.7531C17.4954 18.8896 19.2957 19.61 21.2292 19.8359V25.8854C21.2292 26.4959 21.4798 27.0828 21.92 27.5229C22.36 27.963 22.9468 28.2135 23.5573 28.2135C24.1678 28.2135 24.7547 27.963 25.1948 27.5229C25.6349 27.0828 25.8854 26.4959 25.8854 25.8854V24.0865C28.2396 23.5812 30.2448 22.3625 31.6823 20.6698V25.8854C31.6823 26.4959 31.9328 27.0828 32.3729 27.5229C32.813 27.963 33.4002 28.2135 34.0104 28.2135C34.6209 28.2135 35.2078 27.963 35.6479 27.5229C36.088 27.0828 36.3385 26.4959 36.3385 25.8854V14.5417H35.7917ZM5.20833 25.8854C5.20833 26.4959 5.45885 27.0828 5.89894 27.5229C6.33904 27.963 6.92591 28.2135 7.53646 28.2135C8.14698 28.2135 8.73385 27.963 9.17394 27.5229C9.61404 27.0828 9.86458 26.4959 9.86458 25.8854V15.424C9.86458 14.8135 9.61404 14.2267 9.17394 13.7866C8.73385 13.3465 8.14698 13.0959 7.53646 13.0959C6.92591 13.0959 6.33904 13.3465 5.89894 13.7866C5.45885 14.2267 5.20833 14.8135 5.20833 15.424V25.8854Z" fill="currentColor"/>
      <path d="M21.2292 25.8854V28.6323C18.7231 27.7663 16.5113 26.3361 14.7738 24.471L12.924 26.3208C15.0979 28.4948 17.9896 29.9531 21.2292 30.5052V33.4635C21.2292 34.0741 21.4798 34.6609 21.92 35.101C22.36 35.5411 22.9468 35.7917 23.5573 35.7917C24.1678 35.7917 24.7547 35.5411 25.1948 35.101C25.6349 34.6609 25.8854 34.0741 25.8854 33.4635V30.5052C29.125 29.9531 32.0167 28.4948 34.1906 26.3208L32.3408 24.471C30.6033 26.3361 28.3915 27.7663 25.8854 28.6323V25.8854H21.2292Z" fill="currentColor"/>
      <path d="M25.8854 12.2135V9.46668C28.3915 10.3327 30.6033 11.7629 32.3408 13.628L14.7738 13.628C16.5113 11.7629 18.7231 10.3327 21.2292 9.46668V12.2135H25.8854ZM34.1906 11.7781L36.0404 9.92834C33.8665 7.75438 30.9748 6.29605 27.7342 5.74397V7.75522C27.7342 8.36574 27.4837 8.95256 27.0436 9.39267C26.6035 9.83278 26.0167 10.0833 25.4062 10.0833H21.8071C21.1966 10.0833 20.6098 9.83278 20.1697 9.39267C19.7296 8.95256 19.4792 8.36574 19.4792 7.75522V5.74397C16.2387 6.29605 13.347 7.75438 11.1731 9.92834L13.0229 11.7781C14.7604 9.91303 16.9722 8.48282 19.4792 7.61688V10.0833C19.4792 10.6939 19.7296 11.2807 20.1697 11.7208C20.6098 12.1609 21.1966 12.4115 21.8071 12.4115H25.4062C26.0167 12.4115 26.6035 12.1609 27.0436 11.7208C27.4837 11.2807 27.7342 10.6939 27.7342 10.0833V7.61688C30.2411 8.48282 32.4529 9.91303 34.1906 11.7781Z" fill="currentColor"/>
    </svg>
)

export function AppSidebar() {
  return (
    <Sidebar className="border-r" side="left" collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center justify-between w-full">
            <Button variant="ghost" className="h-8 w-fit p-2">
                <OpenAILogo />
            </Button>
            <SidebarTrigger />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="New Chat" isActive>
              <MessageSquare />
              New chat
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Search Chats">
              <Search />
              Search chats
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Library">
              <Book />
              Library
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Codex">
              <Code />
              Codex
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="GPTs">
              <BotMessageSquare />
              GPTs
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        
        <SidebarSeparator className="my-4"/>

        <SidebarMenu>
            <SidebarMenuItem>
                <p className="text-xs font-medium text-muted-foreground px-4 mb-2">Recent</p>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip="New project">
                    <Folder />
                    New project
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip="Performance">
                    <Folder />
                    Performance
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip="SQL">
                    <Folder />
                    SQL
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip="MOM Try">
                    <Folder />
                    MOM Try
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>


      </SidebarContent>
    </Sidebar>
  );
}
