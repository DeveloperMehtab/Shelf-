import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, User } from "lucide-react";

const Team = () => {
  const teamMembers = [
    {
      name: "Tiyasha Sen",
      role: "Team Leader",
      email: "tiyashasenhs@gmail.com",
      isLeader: true
    },
    {
      name: "Parna Ghosh",
      role: "Member",
      email: "parnag125@gmail.com",
      isLeader: false
    },
    {
      name: "Mehtab Ali Mondal",
      role: "Member", 
      email: "mehtabalimondal78@gmail.com",
      isLeader: false
    },
    {
      name: "Ramesh Biswas",
      role: "Member",
      email: "rameshbiswas855277@gmail.com",
      isLeader: false
    },
    {
      name: "Rajat kumar Mondal",
      role: "Member",
      email: "mondalrajat231@gmail.com",
      isLeader: false
    },
    {
      name: "Subhradeep Dey",
      role: "Member",
      email: "subhradeepdey2005@gmail.com",
      isLeader: false
    }
  ];

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
            Meet Our Team
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Dedicated individuals working together to revolutionize onion storage and reduce food waste.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.map((member, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <User className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-xl font-semibold">
                  {member.name}
                </CardTitle>
                <div className="flex justify-center">
                  <Badge variant={member.isLeader ? "default" : "secondary"}>
                    {member.role}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  <a 
                    href={`mailto:${member.email}`}
                    className="hover:text-primary transition-colors"
                  >
                    {member.email}
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Team;