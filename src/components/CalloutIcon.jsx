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
    user: Lucide.User,
    users: Lucide.Users,
    cookie: Lucide.Cookie,
    globe: Lucide.Globe,
    mail: Lucide.Mail,
    calendar: Lucide.Calendar,
    phone: Lucide.Phone,
    "map-pin": Lucide.MapPin,
    code: Lucide.Code,
    box: Lucide.Box,
    "bar-chart": Lucide.BarChart || Lucide.BarChart2 || Lucide.BarChart3 || Lucide.Activity,
    "bar-chart-2": Lucide.BarChart2 || Lucide.BarChart,
    zap: Lucide.Zap,
    layers: Lucide.Layers,
    compass: Lucide.Compass,
    palette: Lucide.Palette,
    trend: Lucide.TrendingUp,
    "trending-up": Lucide.TrendingUp,
    cpu: Lucide.Cpu,
    brain: Lucide.Brain,
    server: Lucide.Server,
    lightbulb: Lucide.Lightbulb,
    "shield-check": Lucide.ShieldCheck,
    briefcase: Lucide.Briefcase,
    star: Lucide.Star,
    check: Lucide.Check,
    "arrow-right": Lucide.ArrowRight,
  };

  const IconComponent = iconMap[name] || Lucide.HelpCircle;
  return <IconComponent className={className} style={style} strokeWidth={2} />;
}
