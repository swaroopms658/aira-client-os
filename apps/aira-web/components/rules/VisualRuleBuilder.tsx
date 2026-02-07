"use client";

import React, { useEffect, useState } from "react";
import {
    ChevronDown,
    Mail,
    Calendar,
    FileText,
    MessageSquare,
    ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface VisualRuleBuilderProps {
    onRuleChange: (text: string) => void;
    defaultRule?: string;
}

type ServiceType = "gmail" | "calendar" | "drive" | "whatsapp" | null;
type TriggerType = "new_email" | "event_start" | "file_created" | "message_received" | null;
type ActionType = "send_message" | "create_event" | "upload_file" | "send_email" | null;

const SERVICES = [
    { id: "gmail", name: "Gmail", icon: Mail, color: "text-red-500", bg: "bg-red-500/10" },
    { id: "calendar", name: "Google Calendar", icon: Calendar, color: "text-blue-500", bg: "bg-blue-500/10" },
    { id: "drive", name: "Google Drive", icon: FileText, color: "text-yellow-500", bg: "bg-yellow-500/10" },
    { id: "whatsapp", name: "WhatsApp", icon: MessageSquare, color: "text-green-500", bg: "bg-green-500/10" },
];

const TRIGGERS: Record<string, { id: string; name: string }[]> = {
    gmail: [
        { id: "new_email", name: "New Email" },
    ],
    calendar: [
        { id: "event_start", name: "Event Starts" },
    ],
    drive: [
        { id: "file_created", name: "New File Created" },
    ],
    whatsapp: [
        { id: "message_received", name: "Message Received" },
    ]
};

const ACTIONS: Record<string, { id: string; name: string }[]> = {
    whatsapp: [
        { id: "send_message", name: "Send Message" },
    ],
    gmail: [
        { id: "send_email", name: "Send Email" },
    ],
    calendar: [
        { id: "create_event", name: "Create Event" },
    ],
    drive: [
        { id: "upload_file", name: "Upload File" },
    ]
};

export default function VisualRuleBuilder({ onRuleChange }: VisualRuleBuilderProps) {
    const [triggerService, setTriggerService] = useState<ServiceType>(null);
    const [triggerEvent, setTriggerEvent] = useState<TriggerType>(null);
    const [actionService, setActionService] = useState<ServiceType>(null);
    const [actionEvent, setActionEvent] = useState<ActionType>(null);

    // Generate natural language text
    useEffect(() => {
        if (!triggerService || !triggerEvent || !actionService || !actionEvent) return;

        let text = "";

        // Trigger Part
        if (triggerService === "gmail" && triggerEvent === "new_email") {
            text = "When I receive a new email in Gmail";
        } else if (triggerService === "calendar" && triggerEvent === "event_start") {
            text = "When a Google Calendar event starts";
        } else if (triggerService === "drive" && triggerEvent === "file_created") {
            text = "When a new file is uploaded to Google Drive";
        } else if (triggerService === "whatsapp" && triggerEvent === "message_received") {
            text = "When I receive a new WhatsApp message";
        }

        // Connecting words are handled by backend NLP mostly, but good to be explicit
        text += ", then ";

        // Action Part
        if (actionService === "whatsapp" && actionEvent === "send_message") {
            text += "send me a WhatsApp message summary";
        } else if (actionService === "gmail" && actionEvent === "send_email") {
            text += "send an email";
        } else if (actionService === "calendar" && actionEvent === "create_event") {
            text += "create a calendar event";
        } else if (actionService === "drive" && actionEvent === "upload_file") {
            text += "upload the content to Drive";
        }

        onRuleChange(text);
    }, [triggerService, triggerEvent, actionService, actionEvent, onRuleChange]);

    const getService = (id: string | null) => SERVICES.find(s => s.id === id);

    return (
        <div className="flex flex-col gap-6 p-6 bg-secondary/20 rounded-xl border border-border" suppressHydrationWarning>
            {/* Trigger Section */}
            <div className="flex flex-col gap-3">
                <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">When this happens...</span>
                <div className="flex flex-wrap items-center gap-3">
                    {/* Trigger Service */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" className="h-10 min-w-[140px] justify-between bg-background border-dashed border-2">
                                {triggerService ? (
                                    <div className="flex items-center gap-2">
                                        {React.createElement(getService(triggerService)?.icon || Mail, { className: "w-4 h-4" })}
                                        {getService(triggerService)?.name}
                                    </div>
                                ) : (
                                    <span className="text-muted-foreground">Select App...</span>
                                )}
                                <ChevronDown className="w-4 h-4 opacity-50" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start">
                            <DropdownMenuLabel>Trigger App</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            {SERVICES.map((s) => (
                                <DropdownMenuItem key={s.id} onClick={() => { setTriggerService(s.id as ServiceType); setTriggerEvent(null); }}>
                                    <div className="flex items-center gap-2">
                                        <div className={cn("p-1 rounded bg-secondary", s.color)}><s.icon className="w-3 h-3" /></div>
                                        {s.name}
                                    </div>
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* Trigger Event */}
                    {triggerService && (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="h-10 min-w-[160px] justify-between bg-background">
                                    {triggerEvent ? (
                                        TRIGGERS[triggerService]?.find(t => t.id === triggerEvent)?.name
                                    ) : (
                                        <span className="text-muted-foreground">Select Event...</span>
                                    )}
                                    <ChevronDown className="w-4 h-4 opacity-50" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start">
                                <DropdownMenuLabel>Event</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                {TRIGGERS[triggerService]?.map((t) => (
                                    <DropdownMenuItem key={t.id} onClick={() => setTriggerEvent(t.id as TriggerType)}>
                                        {t.name}
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    )}
                </div>
            </div>

            {/* Arrow Divider */}
            <div className="flex items-center gap-2">
                <div className="flex-1 border-t border-border" />
                <ArrowRight className="text-muted-foreground w-5 h-5" />
                <div className="flex-1 border-t border-border" />
            </div>

            {/* Action Section */}
            <div className="flex flex-col gap-3">
                <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Do this...</span>
                <div className="flex flex-wrap items-center gap-3">
                    {/* Action Service */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" className="h-10 min-w-[140px] justify-between bg-background border-dashed border-2">
                                {actionService ? (
                                    <div className="flex items-center gap-2">
                                        {React.createElement(getService(actionService)?.icon || Mail, { className: "w-4 h-4" })}
                                        {getService(actionService)?.name}
                                    </div>
                                ) : (
                                    <span className="text-muted-foreground">Select App...</span>
                                )}
                                <ChevronDown className="w-4 h-4 opacity-50" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start">
                            <DropdownMenuLabel>Action App</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            {SERVICES.map((s) => (
                                <DropdownMenuItem key={s.id} onClick={() => { setActionService(s.id as ServiceType); setActionEvent(null); }}>
                                    <div className="flex items-center gap-2">
                                        <div className={cn("p-1 rounded bg-secondary", s.color)}><s.icon className="w-3 h-3" /></div>
                                        {s.name}
                                    </div>
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* Action Event */}
                    {actionService && (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="h-10 min-w-[160px] justify-between bg-background">
                                    {actionEvent ? (
                                        ACTIONS[actionService]?.find(t => t.id === actionEvent)?.name
                                    ) : (
                                        <span className="text-muted-foreground">Select Action...</span>
                                    )}
                                    <ChevronDown className="w-4 h-4 opacity-50" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start">
                                <DropdownMenuLabel>Action</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                {ACTIONS[actionService]?.map((t) => (
                                    <DropdownMenuItem key={t.id} onClick={() => setActionEvent(t.id as ActionType)}>
                                        {t.name}
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    )}
                </div>
            </div>
        </div>
    );
}
