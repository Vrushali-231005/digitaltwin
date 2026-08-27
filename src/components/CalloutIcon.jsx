import React from "react";
import * as Lucide from "lucide-react";

export default function CalloutIcon({ name, className = "w-5 h-5", style }) {
  const iconMap = {
    database: Lucide.Database,
    settings: Lucide.Settings,
    gear: Lucide.Settings,
    share: Lucide.Share2,
    "share-2": Lucide.Share2,
    shield: Lucide.Shield,
    clock: Lucide.Clock,
    users: Lucide.Users,
    cookie: Lucide.Cookie,
    globe: Lucide.Globe,
    mail: Lucide.Mail,
    calendar: Lucide.Calendar,
    phone: Lucide.Phone,
    "map-pin": Lucide.MapPin,
    code: Lucide.Code,
    box: Lucide.Box,
    "bar-chart": Lucide.BarChart,
    palette: Lucide.Palette,
    trend: Lucide.TrendingUp,
    "trending-up": Lucide.TrendingUp,
    cpu: Lucide.Cpu,
    layers: Lucide.Layers,
    brain: Lucide.Brain,
    server: Lucide.Server,
    lightbulb: Lucide.Lightbulb,
    "shield-check": Lucide.ShieldCheck,
    briefcase: Lucide.Briefcase,
    star: Lucide.Star,
  };

  const IconComponent = iconMap[name] || Lucide.HelpCircle;
  return <IconComponent className={className} style={style} strokeWidth={2} />;
}
