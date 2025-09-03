// src/components/sections/about.tsx
"use client";

import { Section } from "@/components/ui/section";
import { ScrollReveal } from "../ui/scroll-reveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import Image from "next/image";
import { Award, Briefcase, Code, GraduationCap, Heart, Home, Mail, MessageSquare, MoreHorizontal, Plus, Search, Users, UserPlus } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { useIsMobile } from "@/hooks/use-mobile";

const navButtons = [
    { label: "Education", section: "education", icon: <GraduationCap /> },
    { label: "Experience", section: "experience", icon: <Briefcase /> },
    { label: "Skills", section: "skills", icon: <Code /> },
    { label: "Certifications", section: "certs", icon: <Award /> },
    { label: "Hobbies", section: "hobbies", icon: <Heart /> },
    { label: "Contact", section: "contact", icon: <Mail /> },
];

const SafariFrame = ({ children }: { children: React.ReactNode }) => (
  <Card className="overflow-hidden shadow-2xl bg-muted/30">
    <div className="flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-800/50 border-b border-gray-300 dark:border-gray-700">
      <div className="flex gap-1.5">
        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
      </div>
      <div className="flex-grow text-center text-xs md:text-sm font-mono bg-gray-100 dark:bg-gray-700 rounded-md py-1">
        https://linkedin.com/in/kayshaah
      </div>
    </div>
    <div className="bg-white dark:bg-card">
      {children}
    </div>
  </Card>
);

const LinkedinHeader = () => (
  <div className="bg-card border-b sticky top-0 z-10">
      <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-14">
              <div className="flex items-center gap-2">
                  <svg role="img" viewBox="0 0 24 24" className="h-7 w-7 md:h-8 md:w-8" fill="#0A66C2" xmlns="http://www.w3.org/2000/svg"><title>LinkedIn</title><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"></path></svg>
                  <div className="relative w-40 sm:w-64 hidden sm:block">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <input placeholder="Search" className="w-full pl-10 pr-4 py-2 text-sm bg-muted rounded-md" />
                  </div>
              </div>
              <div className="flex items-center gap-2 sm:gap-4 text-muted-foreground">
                  <div className="flex flex-col items-center cursor-pointer hover:text-foreground">
                      <Home className="h-5 w-5 sm:h-6 sm:w-6" />
                      <span className="text-[10px] sm:text-xs hidden sm:block">Home</span>
                  </div>
                  <div className="flex flex-col items-center cursor-pointer hover:text-foreground">
                      <Users className="h-5 w-5 sm:h-6 sm:w-6" />
                      <span className="text-[10px] sm:text-xs hidden sm:block">My Network</span>
                  </div>
                  <div className="flex flex-col items-center cursor-pointer hover:text-foreground">
                      <Briefcase className="h-5 w-5 sm:h-6 sm:w-6" />
                      <span className="text-[10px] sm:text-xs hidden sm:block">Jobs</span>
                  </div>
                  <div className="flex flex-col items-center cursor-pointer hover:text-foreground">
                      <MessageSquare className="h-5 w-5 sm:h-6 sm:w-6" />
                      <span className="text-[10px] sm:text-xs hidden sm:block">Messaging</span>
                  </div>
              </div>
          </div>
      </div>
  </div>
);

const SidebarProfileCard = ({ name, title, imgSrc, buttonType }: { name: string, title: string, imgSrc: string, buttonType: 'message' | 'connect' }) => (
    <div className="flex items-start gap-4">
      <Avatar className="h-12 w-12 mt-1">
        <Image src={imgSrc} alt={name} width={48} height={48} className="rounded-full object-cover"/>
      </Avatar>
      <div className="flex-grow">
        <p className="font-semibold">{name}</p>
        <p className="text-xs text-muted-foreground">{title}</p>
        {buttonType === 'message' ? (
          <Button variant="outline" size="sm" className="mt-2 h-8 rounded-full border-gray-500 text-gray-500 [&>svg]:text-gray-500 hover:bg-muted">
            <MessageSquare />
            Message
          </Button>
        ) : (
          <Button variant="outline" size="sm" className="mt-2 h-8 rounded-full border-gray-500 text-gray-500 [&>svg]:text-gray-500 hover:bg-muted">
            <UserPlus />
            Connect
          </Button>
        )}
      </div>
    </div>
);

export function AboutSection({ 
    onPromptSubmit, 
    onExploreJourneyClick 
}: { 
    onPromptSubmit: (section: string, prompt: string, response?: string) => void;
    onExploreJourneyClick: () => void;
}) {
  const router = useRouter();
  const isMobile = useIsMobile();

  const handleDropdownSelect = (section: string) => {
    if (section === 'resume') {
        router.push('/resume');
    } else {
        onPromptSubmit(section, '');
    }
  }

  return (
    <Section id="about" className="bg-muted/40 py-16 md:py-24">
      <ScrollReveal className="max-w-7xl mx-auto" yOffset={0}>
        <SafariFrame>
          <LinkedinHeader />
          <div className="p-4 md:p-8 grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Main Content */}
            <ScrollReveal className="lg:col-span-3 space-y-8" xOffset={isMobile ? 0 : -100}>
              <Card className="overflow-hidden">
                <div className="relative h-24 sm:h-48 md:h-64 bg-gray-200">
                  <Image
                    src="/assets/linkedin_banner.jpg"
                    alt="Banner"
                    fill
                    style={{objectFit: "cover"}}
                  />
                   <div className="absolute right-4 -bottom-10 sm:right-6 sm:-bottom-16">
                    <Avatar className="h-24 w-24 sm:h-48 sm:w-48 border-4 border-card">
                      <AvatarImage src="/assets/linkedin_photo.jpg" />
                      <AvatarFallback>KS</AvatarFallback>
                    </Avatar>
                  </div>
                </div>
                <CardContent className="p-4 md:p-6 space-y-4 pt-14 sm:pt-6">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold whitespace-nowrap">Kashish Shah</h2>
                    <p className="text-sm sm:text-base text-muted-foreground">AI & Data Solutions Engineer</p>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1">Mumbai, India &bull; <button onClick={() => onPromptSubmit('contact', '')} className="text-primary hover:underline">Contact info</button></p>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-2 w-full">
                    <Button size="sm" className="flex-1 bg-[#0A66C2] hover:bg-[#0A66C2]/90" onClick={onExploreJourneyClick}>
                      <Plus className="mr-1 h-4 w-4" /> Explore My Journey
                    </Button>
                    <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1 text-[#0A66C2] border-[#0A66C2] hover:bg-[#0A66C2]/10 hover:text-[#0A66C2]" onClick={() => onPromptSubmit('contact', '')}>
                          Contact Me
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm" className="h-9 w-9 p-0 text-foreground hover:bg-muted">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                             {navButtons.map((button) => (
                               <DropdownMenuItem key={button.section} onSelect={() => handleDropdownSelect(button.section)} className="hover:bg-[#0A66C2]/10 focus:bg-[#0A66C2]/10">
                                 {button.icon}
                                 <span>{button.label}</span>
                               </DropdownMenuItem>
                             ))}
                             <DropdownMenuItem onSelect={() => handleDropdownSelect('resume')} className="hover:bg-[#0A66C2]/10 focus:bg-[#0A66C2]/10">
                                <Users />
                                <span>Resume</span>
                             </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">About</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    A passionate and driven AI and Data Solutions Engineer currently pursuing a Master of Science in Applied Artificial Intelligence. With a strong foundation in computer engineering and hands-on experience in data modeling, machine learning, and software development, I am dedicated to creating innovative solutions that leverage cutting-edge technology.
                    <br/><br/>
                    I thrive on solving complex problems and am constantly exploring new frontiers in AI to build intelligent systems that deliver impactful results.
                  </p>
                </CardContent>
              </Card>

            </ScrollReveal>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              <ScrollReveal xOffset={isMobile ? 0 : 100}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Who viewed your profile</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <SidebarProfileCard name="Bill Gates" title="Co-chair, Bill & Melinda Gates" imgSrc="/assets/bill_gates.jpg" buttonType="message" />
                    <SidebarProfileCard name="Elon Musk" title="Chief Engineer, SpaceX" imgSrc="/assets/elon_musk.jpg" buttonType="message" />
                    <SidebarProfileCard name="Sundar Pichai" title="CEO, Alphabet & Google" imgSrc="/assets/sundar_pichai.jpg" buttonType="message" />
                  </CardContent>
                </Card>
              </ScrollReveal>

              <ScrollReveal xOffset={isMobile ? 0 : 100} delay={200}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">People you may know</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <SidebarProfileCard name="Jeff Bezos" title="Founder, Amazon" imgSrc="/assets/jeff_bezos.jpg" buttonType="connect" />
                    <SidebarProfileCard name="Shantanu Narayen" title="CEO, Adobe" imgSrc="/assets/shantanu_narayen.jpg" buttonType="connect" />
                    <SidebarProfileCard name="Ted Sarandos" title="Co-CEO, Netflix" imgSrc="/assets/ted_sarandos.jpg" buttonType="connect" />
                  </CardContent>
                </Card>
              </ScrollReveal>
            </div>
          </div>
        </SafariFrame>
      </ScrollReveal>
    </Section>
  );
}
