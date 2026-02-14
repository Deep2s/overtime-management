import React from 'react';
import { Layout } from "@/components/layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { Search, Share2, MessageCircle, ChevronLeft, ChevronRight, MapPin, Mail, Phone, Send, X } from 'lucide-react'
import { cn } from "@/lib/utils"

// --- Mock Data ---

const contacts = [
    { name: "Andi Lane", avatar: "https://i.pravatar.cc/150?u=a", online: false },
    { name: "ByeWind", avatar: "https://i.pravatar.cc/150?u=b", online: true },
    { name: "Bruce Wayne", avatar: "https://i.pravatar.cc/150?u=c", online: false },
    { name: "Drew Cano", avatar: "https://i.pravatar.cc/150?u=d", online: false, busy: true },
    { name: "Emma Smith", avatar: "https://i.pravatar.cc/150?u=e", online: true },
    { name: "John Smith", avatar: "https://i.pravatar.cc/150?u=j", online: false },
    { name: "Kate Morrison", avatar: "https://i.pravatar.cc/150?u=k", online: true },
    { name: "Koray Okumus", avatar: "https://i.pravatar.cc/150?u=ko", online: false },
    { name: "Michael Brown", avatar: "https://i.pravatar.cc/150?u=m", online: false, initial: 'M' },
    { name: "Melody Macy", avatar: "https://i.pravatar.cc/150?u=mm", online: false },
    { name: "Natali Craig", avatar: "https://i.pravatar.cc/150?u=n", online: true },
    { name: "Orlando Diggs", avatar: "https://i.pravatar.cc/150?u=o", online: false },
]

const groupedContacts = contacts.reduce((acc, contact) => {
    const firstLetter = contact.name[0].toUpperCase();
    if (!acc[firstLetter]) acc[firstLetter] = [];
    acc[firstLetter].push(contact);
    return acc;
}, {} as Record<string, typeof contacts>);

const timeSlots = Array.from({ length: 12 }, (_, i) => i + 8); // 8 AM to 7 PM

// --- Components ---

export function Schedule() {
    const [selectedEmployee, setSelectedEmployee] = React.useState("ByeWind");
    const [chatOpen, setChatOpen] = React.useState(false);
    const [messages, setMessages] = React.useState([
        { id: 1, text: "Hey! How are you?", sender: "them", time: "10:30 AM" },
        { id: 2, text: "I'm good, thanks! How about you?", sender: "me", time: "10:32 AM" },
        { id: 3, text: "Doing great! Want to discuss the project?", sender: "them", time: "10:33 AM" },
    ]);
    const [newMessage, setNewMessage] = React.useState("");

    const handleSendMessage = () => {
        if (newMessage.trim()) {
            const now = new Date();
            const time = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
            setMessages([...messages, { 
                id: messages.length + 1, 
                text: newMessage, 
                sender: "me", 
                time 
            }]);
            setNewMessage("");
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };


    return (
        <Layout className="px-4 sm:px-6 pt-0 md:pt-0 pb-2 md:gap-4 overflow-hidden">
            <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-6rem)]">
                {/* Left Sidebar - Contact List */}
                <div className="w-full lg:w-64 flex-shrink-0 flex flex-col gap-4 h-full overflow-hidden">
                    <div className="relative flex-shrink-0">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search"
                            className="pl-9 bg-white rounded-xl border-slate-200"
                        />
                        <span className="absolute right-2.5 top-2.5 text-xs text-muted-foreground">⌘/</span>
                    </div>

                    <div className="flex-1 overflow-y-auto pr-2">
                        {Object.entries(groupedContacts).sort().map(([letter, items]) => (
                            <div key={letter} className="mb-4">
                                <div className="text-xs font-medium text-muted-foreground mb-2 pl-2">{letter}</div>
                                <div className="space-y-1">
                                    {items.map((contact) => (
                                        <button
                                            key={contact.name}
                                            onClick={() => setSelectedEmployee(contact.name)}
                                            className={cn(
                                                "flex items-center gap-3 w-full p-2 rounded-xl text-left transition-colors",
                                                contact.name === selectedEmployee ? "bg-blue-50/80" : "hover:bg-slate-50"
                                            )}
                                        >
                                            <div className="relative">
                                                <Avatar className="h-9 w-9">
                                                    <AvatarImage src={contact.avatar} />
                                                    <AvatarFallback>{contact.name[0]}</AvatarFallback>
                                                </Avatar>
                                                {contact.online && <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-500 border-2 border-white"></span>}
                                                {contact.busy && <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-red-500 border-2 border-white"></span>}
                                            </div>
                                            <span className={cn("text-sm font-medium", contact.name === selectedEmployee ? "text-blue-600" : "text-slate-700")}>
                                                {contact.name}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 flex flex-col h-full overflow-hidden">
                    <div className="flex-1 overflow-y-auto pr-2 space-y-6">
                        {/* User Profile Card */}
                        <Card className="p-6 rounded-3xl border-slate-100 shadow-sm bg-blue-50 flex-shrink-0">
                            <div className="flex flex-col md:flex-row justify-between gap-6">
                                <div className="flex items-start gap-4">
                                    <div className="relative">
                                        <Avatar className="h-16 w-16 md:h-20 md:w-20 rounded-full border-4 border-white shadow-lg ring-2 ring-blue-200">
                                            <AvatarImage src="https://i.pravatar.cc/150?u=b" />
                                            <AvatarFallback className="bg-blue-500 text-white">BW</AvatarFallback>
                                        </Avatar>
                                        <span className="absolute bottom-0 right-0 h-5 w-5 rounded-full bg-green-500 border-3 border-white shadow-md"></span>
                                    </div>
                                    <div className="space-y-1">
                                        <h2 className="text-xl font-bold text-slate-900">{selectedEmployee}</h2>
                                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
                                            <div className="flex items-center gap-1">
                                                <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">Developer</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <MapPin className="h-3.5 w-3.5 text-blue-500" />
                                                <span>SF, Bay Area</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Mail className="h-3.5 w-3.5 text-purple-500" />
                                                <span>byewind@twitter.com</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Phone className="h-3.5 w-3.5 text-green-500" />
                                                <span>+852 19850622</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-6 pt-2">
                                            <div>
                                                <div className="text-xs text-slate-500">Projects</div>
                                                <div className="font-semibold text-blue-600 text-lg">75</div>
                                            </div>
                                            <div>
                                                <div className="text-xs text-slate-500">Working group</div>
                                                <div className="font-semibold text-purple-600 text-lg">23</div>
                                            </div>
                                            <div>
                                                <div className="text-xs text-slate-500">Likes</div>
                                                <div className="font-semibold text-pink-600 text-lg">1,123</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <Button variant="outline" size="sm" className="gap-2 rounded-xl h-9 border-blue-200 text-blue-600 hover:bg-blue-50">
                                        <Share2 className="h-4 w-4" />
                                    </Button>
                                    <Button 
                                        size="sm" 
                                        className="gap-2 rounded-xl h-9 bg-blue-600 hover:bg-blue-700 text-white shadow-md"
                                        onClick={() => setChatOpen(!chatOpen)}
                                    >
                                        <MessageCircle className="h-4 w-4" /> Message
                                    </Button>
                                </div>
                            </div>
                        </Card>

                        {/* Schedule Card */}
                        <Card className="p-6 rounded-3xl border-slate-100 shadow-sm bg-white flex-shrink-0">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="font-semibold text-lg text-slate-900">His schedule</h3>
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-1">
                                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-blue-50 hover:text-blue-600">
                                            <ChevronLeft className="h-4 w-4" />
                                        </Button>
                                        <span className="font-medium text-slate-700">Feb 15</span>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-blue-50 hover:text-blue-600">
                                            <ChevronRight className="h-4 w-4" />
                                        </Button>
                                    </div>
                                    <Button variant="secondary" size="sm" className="rounded-xl h-8 px-4 bg-blue-500 hover:bg-blue-600 text-white shadow-md">
                                        Today
                                    </Button>
                                </div>
                            </div>

                            <div className="relative grid grid-cols-[auto_1fr] min-h-[600px]">
                                 {/* Time Labels */}
                                 <div className="pr-4 flex flex-col justify-between pt-10 pb-6 text-xs text-slate-400 font-medium text-right gap-8">
                                    {timeSlots.map(hour => (
                                        <div key={hour} className="h-10">{hour > 12 ? `${hour - 12} PM` : `${hour} AM`}</div>
                                    ))}
                                 </div>

                                 {/* Calendar Grid */}
                                 <div className="relative">
                                    {/* Days Header */}
                                    <div className="grid grid-cols-7 mb-4">
                                        {['Mo 12', 'Tu 13', 'We 14', 'Th 15', 'Fr 16', 'Sa 17', 'Su 18'].map((day) => (
                                            <div key={day} className="text-center">
                                                <div className={cn(
                                                    "text-xs font-medium mb-1 transition-colors",
                                                     day.includes('Th 15') ? "text-blue-600 font-bold" : "text-slate-400"
                                                )}>{day.split(' ')[0]} {day.split(' ')[1]}</div>
                                                {day.includes('Th 15') && <div className="h-1.5 w-1.5 bg-blue-600 rounded-full mx-auto shadow-sm"></div>}
                                            </div>
                                        ))}
                                    </div>

                                    {/* Grid Lines */}
                                    <div className="absolute inset-x-0 top-8 bottom-0 flex flex-col justify-between pointer-events-none">
                                        {timeSlots.map(hour => (
                                             <div key={hour} className="border-b border-slate-50 h-full flex-1"></div>
                                        ))}
                                    </div>

                                    {/* Current Time Line (Mocked at 12:30) */}
                                    <div className="absolute top-[42%] left-0 right-0 z-10 flex items-center pointer-events-none">
                                        <div className="bg-slate-900 text-white text-[10px] px-1.5 py-0.5 rounded-full -ml-12 font-bold z-20">12:30</div>
                                        <div className="h-px bg-slate-900 flex-1"></div>
                                    </div>

                                    {/* Events Layer */}
                                    <div className="grid grid-cols-7 gap-1 h-full pt-2 relative z-0">
                                        {/* Map columns and place events roughly by visual estimation logic since this is a mock */}
                                        {/* Monday */}
                                        <div className="relative">
                                             <EventCard top="0%" height="16%" title="Cloud project meeting" time="8:00 - 10:00" color="bg-slate-100" />
                                             <EventCard top="55%" height="12%" title="Project Kick off" time="14:30 - 16:00" color="bg-blue-50" attendees={['https://i.pravatar.cc/150?u=3', 'https://i.pravatar.cc/150?u=4']} />
                                        </div>
                                        
                                        {/* Tuesday */}
                                        <div className="relative">
                                            <EventCard top="4%" height="12%" title="Test the prototypes" time="8:30 - 10:00" color="bg-slate-100" />
                                            <EventCard top="20%" height="16%" title="Requirements discussion" time="10:30 - 12:30" color="bg-blue-100" attendees={['https://i.pravatar.cc/150?u=1', 'https://i.pravatar.cc/150?u=2']} />
                                            <EventCard top="40%" height="4%" title="Team Lunch" time="13:00 - 14:00" color="bg-white border text-center pt-1" minimalist />
                                        </div>

                                        {/* Wednesday */}
                                        <div className="relative">
                                            {/* No events */}
                                        </div>

                                        {/* Thursday */}
                                        <div className="relative">
                                            <EventCard top="20%" height="16%" title="Meeting with Emma" time="10:30 - 12:30" color="bg-slate-100" attendees={['https://i.pravatar.cc/150?u=e']} />
                                            <EventCard top="55%" height="16%" title="Meeting with John" time="14:30 - 16:30" color="bg-indigo-100" attendees={['https://i.pravatar.cc/150?u=j']} />
                                            <EventCard top="65%" height="20%" title="New Product meeting" time="15:30 - 18:00" color="bg-slate-50" attendees={['https://i.pravatar.cc/150?u=5', 'https://i.pravatar.cc/150?u=6', 'https://i.pravatar.cc/150?u=7']} />
                                        </div>

                                        {/* Friday */}
                                        <div className="relative">
                                             <EventCard top="4%" height="10%" title="Design feedback" time="8:30 - 9:50" color="bg-blue-50" />
                                        </div>

                                        {/* Saturday */}
                                        <div className="relative">
                                            {/* No events */}
                                        </div>

                                         {/* Sunday */}
                                         <div className="relative">
                                             <EventCard top="45%" height="8%" title="Test" time="14:00 - 15:00" color="bg-blue-100" />
                                             <EventCard top="25%" height="40%" title="Drew birthday" time="11:00 - 16:00" color="bg-indigo-50" attendees={['https://i.pravatar.cc/150?u=d', 'https://i.pravatar.cc/150?u=8', 'https://i.pravatar.cc/150?u=9']} />
                                         </div>
                                    </div>
                                 </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>

            {/* Facebook-style Chat Window */}
            {chatOpen && (
                <div className="fixed bottom-6 right-6 w-[380px] h-[550px] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col z-50">
                    {/* Chat Header */}
                    <div className="flex items-center justify-between p-4 border-b border-slate-200 bg-blue-500 rounded-t-2xl">
                        <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10 ring-2 ring-white">
                                <AvatarImage src={contacts.find(c => c.name === selectedEmployee)?.avatar} />
                                <AvatarFallback className="bg-white text-blue-600">{selectedEmployee[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                                <h3 className="font-semibold text-sm text-white">{selectedEmployee}</h3>
                                <p className="text-xs text-blue-100">Active now</p>
                            </div>
                        </div>
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 hover:bg-white/20 text-white"
                            onClick={() => setChatOpen(false)}
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
                        {messages.map((message) => (
                            <div 
                                key={message.id} 
                                className={cn(
                                    "flex flex-col gap-1",
                                    message.sender === "me" ? "items-end" : "items-start"
                                )}
                            >
                                <div 
                                    className={cn(
                                        "max-w-[75%] rounded-2xl px-4 py-2 shadow-sm",
                                        message.sender === "me" 
                                            ? "bg-purple-600 text-white" 
                                            : "bg-white text-slate-900 border border-slate-200"
                                    )}
                                >
                                    <p className="text-sm">{message.text}</p>
                                </div>
                                <span className="text-xs text-slate-400">{message.time}</span>
                            </div>
                        ))}
                    </div>

                    {/* Message Input */}
                    <div className="p-4 border-t border-slate-200 bg-white rounded-b-2xl">
                        <div className="flex gap-2">
                            <Textarea
                                placeholder="Type a message..."
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                onKeyDown={handleKeyPress}
                                className="min-h-[44px] max-h-[120px] resize-none rounded-xl border-slate-200 focus:border-blue-300 focus:ring-blue-200"
                                rows={1}
                            />
                            <Button 
                                size="icon" 
                                className="h-11 w-11 rounded-xl bg-purple-600 hover:bg-purple-700 flex-shrink-0 shadow-md"
                                onClick={handleSendMessage}
                                disabled={!newMessage.trim()}
                            >
                                <Send className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </Layout>
    )
}

function EventCard({ top, height, title, time, color, attendees, minimalist }: any) {
    return (
        <div 
            className={cn(
                "absolute left-0 right-0 p-3 rounded-xl text-xs flex flex-col justify-between",
                color,
                minimalist ? "items-center justify-center p-1" : ""
            )}
            style={{ top, height }}
        >
            {!minimalist && (
                <>
                    <div className="font-medium text-slate-800 line-clamp-2 leading-tight">{title}</div>
                    <div className="text-slate-500 mb-1">{time}</div>
                    {attendees && (
                         <div className="flex -space-x-1.5 mt-auto">
                            {attendees.map((src: string, i: number) => (
                                <Avatar key={i} className="h-5 w-5 border border-white">
                                    <AvatarImage src={src} />
                                </Avatar>
                            ))}
                        </div>
                    )}
                </>
            )}
            {minimalist && (
                <div className="flex -space-x-1">
                    <Avatar className="h-5 w-5 border border-white"><AvatarImage src="https://i.pravatar.cc/150?u=12" /></Avatar>
                    <Avatar className="h-5 w-5 border border-white"><AvatarImage src="https://i.pravatar.cc/150?u=13" /></Avatar>
                </div>
            )}
        </div>
    )
}
