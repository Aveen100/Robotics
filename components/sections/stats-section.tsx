import { Card, CardContent } from "@/components/ui/card";
import ClientStaggeredChildren from "@/components/client/client-staggered-children";
import ClientStaggerChild from "@/components/client/client-stagger-child";
import ClientFadeIn from "@/components/client/client-fade-in";

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "200+", label: "Global Clients" },
  { value: "50+", label: "AI Solutions" },
];

export default function StatsSection() {
  return (
    <div className="container mx-auto mt-16">
      <ClientFadeIn delay={0.6}>
        {/* <div className="grid grid-cols-2 md:grid-cols-3 gap-y-8 gap-x-4">
          <ClientStaggeredChildren className="grid grid-cols-2 md:grid-cols-3 gap-y-8 gap-x-4 w-full">
            {stats.map((stat, index) => (
              <ClientStaggerChild key={index}>
                <Card className="flex gap-x-4 items-center justify-center border border-slate-600 bg-gradient-to-r from-blue-900 via-slate-800 to-blue-900 shadow-lg rounded-2xl min-h-[150px] w-auto max-w-xs">
                  <CardContent className="p-4 text-center break-words">
                    <p className="text-3xl font-bold text-blue-400 mb-1">
                      {stat.value}
                    </p>
                    <p className="text-slate-400">{stat.label}</p>
                  </CardContent>
                </Card>
              </ClientStaggerChild>
            ))}
          </ClientStaggeredChildren>
        </div> */}


        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          <ClientStaggeredChildren className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 w-full">
            {stats.map((stat, index) => (
              <ClientStaggerChild key={index}>
                <Card className="border-none bg-white/5 backdrop-blur-sm">
                  <CardContent className="p-6 text-center">
                    <p className="text-3xl font-bold text-blue-400 mb-1">{stat.value}</p>
                    <p className="text-slate-400">{stat.label}</p>
                  </CardContent>
                </Card>
              </ClientStaggerChild>
            ))}
          </ClientStaggeredChildren>
        </div>
      </ClientFadeIn>
    </div>
  );
}
