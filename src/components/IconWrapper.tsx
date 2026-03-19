import React from 'react';
import { 
  BarChart3, 
  Search, 
  Share2, 
  Mail, 
  PenTool, 
  Smartphone, 
  Globe, 
  Zap 
} from 'lucide-react';

export const IconWrapper = ({ iconName }: { iconName: string }) => {
  const icons: Record<string, React.ReactNode> = {
    BarChart3: <BarChart3 className="w-6 h-6" />,
    Search: <Search className="w-6 h-6" />,
    Share2: <Share2 className="w-6 h-6" />,
    Mail: <Mail className="w-6 h-6" />,
    PenTool: <PenTool className="w-6 h-6" />,
    Smartphone: <Smartphone className="w-6 h-6" />,
    Globe: <Globe className="w-6 h-6" />,
    Zap: <Zap className="w-6 h-6" />,
  };

  return icons[iconName] || <Zap className="w-6 h-6" />;
};
