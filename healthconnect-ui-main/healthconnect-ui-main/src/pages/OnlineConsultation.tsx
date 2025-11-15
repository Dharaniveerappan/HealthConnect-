import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Video, VideoOff, Mic, MicOff, PhoneOff, Send, FileText } from "lucide-react";
import Header from "@/components/Header";

const OnlineConsultation = () => {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [message, setMessage] = useState("");

  const messages = [
    { id: 1, sender: "doctor", text: "Hello! How are you feeling today?", time: "10:01 AM" },
    { id: 2, sender: "patient", text: "Hi Doctor, I've been having some chest discomfort.", time: "10:02 AM" },
    { id: 3, sender: "doctor", text: "Can you describe the discomfort? Is it sharp or dull?", time: "10:03 AM" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">
          {/* Video Section */}
          <div className="lg:col-span-2 space-y-4">
            <Card className="h-full">
              <CardContent className="p-6 h-full flex flex-col">
                {/* Video Area */}
                <div className="flex-1 bg-muted rounded-lg flex items-center justify-center mb-4 relative overflow-hidden">
                  <div className="text-center space-y-2">
                    <Avatar className="h-24 w-24 mx-auto bg-primary/10">
                      <AvatarFallback className="text-primary font-semibold text-3xl">
                        SJ
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold text-lg">Dr. Sarah Johnson</h3>
                      <Badge className="bg-green-100 text-green-700">Connected</Badge>
                    </div>
                  </div>
                  
                  {/* Self Video (Picture-in-Picture) */}
                  <div className="absolute bottom-4 right-4 w-32 h-24 bg-muted-foreground/20 rounded-lg border-2 border-white flex items-center justify-center">
                    <span className="text-xs text-white">Your Video</span>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-center space-x-4">
                  <Button
                    size="lg"
                    variant={isMuted ? "destructive" : "secondary"}
                    onClick={() => setIsMuted(!isMuted)}
                    className="rounded-full h-14 w-14"
                  >
                    {isMuted ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
                  </Button>
                  <Button
                    size="lg"
                    variant={!isVideoOn ? "destructive" : "secondary"}
                    onClick={() => setIsVideoOn(!isVideoOn)}
                    className="rounded-full h-14 w-14"
                  >
                    {isVideoOn ? <Video className="h-6 w-6" /> : <VideoOff className="h-6 w-6" />}
                  </Button>
                  <Button
                    size="lg"
                    variant="destructive"
                    className="rounded-full h-14 w-14"
                  >
                    <PhoneOff className="h-6 w-6" />
                  </Button>
                  <Button
                    size="lg"
                    variant="secondary"
                    className="rounded-full h-14 w-14"
                  >
                    <FileText className="h-6 w-6" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Chat Section */}
          <Card className="h-full">
            <CardContent className="p-0 h-full flex flex-col">
              <div className="p-4 border-b">
                <h3 className="font-semibold">Chat & Notes</h3>
              </div>
              
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'patient' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-3 ${
                        msg.sender === 'patient'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                      <span className="text-xs opacity-70 mt-1 block">{msg.time}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t">
                <div className="flex space-x-2">
                  <Input
                    placeholder="Type a message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                  <Button size="icon">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default OnlineConsultation;
