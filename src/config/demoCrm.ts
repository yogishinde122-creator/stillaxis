/**
 * Sample data for the StillAxis Inquiry + CRM demo.
 * EVERYTHING here is fictional: names, phone numbers and courses are made up
 * and nothing is stored or sent anywhere.
 */
import { demoBusiness } from "@/config/demoBusiness";

export type StageId = "new" | "contacted" | "demo" | "enrolled" | "lost";
export type LeadSource = "Website" | "WhatsApp" | "Instagram" | "Walk-in";
export type Priority = "high" | "medium" | "low";

export interface Lead {
  id: number;
  name: string;
  phone: string; // masked sample number
  course: string;
  source: LeadSource;
  stage: StageId;
  lastContact: string;
  priority: Priority;
  notes: string;
}

export const stages: { id: StageId; label: string; hint: string }[] = [
  { id: "new", label: "New", hint: "Just inquired" },
  { id: "contacted", label: "Contacted", hint: "Replied or called" },
  { id: "demo", label: "Demo Booked", hint: "Free demo class" },
  { id: "enrolled", label: "Enrolled", hint: "Fee paid" },
  { id: "lost", label: "Lost", hint: "Not interested" },
];

export const sources: LeadSource[] = ["Website", "WhatsApp", "Instagram", "Walk-in"];
export const courseNames: string[] = demoBusiness.courses.map((c) => c.name);

const [foundation, boosters, english, excel] = courseNames;

export const sampleLeads: Lead[] = [
  { id: 1, name: "Aarav Kulkarni", phone: "+91 98XXX XX201", course: foundation, source: "Website", stage: "new", lastContact: "10 min ago", priority: "high", notes: "" },
  { id: 2, name: "Sneha Patil", phone: "+91 97XXX XX342", course: english, source: "WhatsApp", stage: "new", lastContact: "1 hour ago", priority: "medium", notes: "" },
  { id: 3, name: "Rohan Deshmukh", phone: "+91 99XXX XX118", course: boosters, source: "Instagram", stage: "new", lastContact: "3 hours ago", priority: "high", notes: "" },
  { id: 4, name: "Priya Joshi", phone: "+91 98XXX XX776", course: excel, source: "Walk-in", stage: "contacted", lastContact: "Yesterday", priority: "low", notes: "Asked about weekend batch timing." },
  { id: 5, name: "Omkar Shinde", phone: "+91 96XXX XX430", course: foundation, source: "Website", stage: "contacted", lastContact: "Yesterday", priority: "medium", notes: "Parent will call back after exams." },
  { id: 6, name: "Neha Bhosale", phone: "+91 98XXX XX905", course: english, source: "WhatsApp", stage: "demo", lastContact: "2 days ago", priority: "high", notes: "Demo class on Saturday, 6 PM." },
  { id: 7, name: "Kunal More", phone: "+91 97XXX XX514", course: boosters, source: "Website", stage: "demo", lastContact: "2 days ago", priority: "medium", notes: "" },
  { id: 8, name: "Isha Jadhav", phone: "+91 99XXX XX067", course: foundation, source: "Instagram", stage: "enrolled", lastContact: "4 days ago", priority: "low", notes: "Fee paid. Batch: Mon-Fri 5 PM." },
  { id: 9, name: "Vikram Pawar", phone: "+91 98XXX XX389", course: excel, source: "Walk-in", stage: "enrolled", lastContact: "5 days ago", priority: "low", notes: "" },
  { id: 10, name: "Tanvi Gaikwad", phone: "+91 96XXX XX822", course: english, source: "WhatsApp", stage: "lost", lastContact: "1 week ago", priority: "low", notes: "Joined another institute." },
];

export function followUpMessage(lead: Pick<Lead, "name" | "course">): string {
  const first = lead.name.split(" ")[0];
  return `Hi ${first}, thanks for your interest in "${lead.course}" at ${demoBusiness.name}. Your first demo class is free. Would you like us to book a slot for you this week?`;
}

export function maskPhone(raw: string): string {
  const d = raw.replace(/\D/g, "").slice(-10);
  return `+91 ${d.slice(0, 2)}XXX XX${d.slice(-3)}`;
}
