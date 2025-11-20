import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Briefcase, Sparkles } from "lucide-react";

interface ProfileCardProps {
  profile: {
    id: number;
    nome: string;
    foto: string;
    cargo: string;
    resumo: string;
    localizacao: string;
    area: string;
    habilidadesTecnicas: string[];
  };
  onClick: () => void;
}

export default function ProfileCard({ profile, onClick }: ProfileCardProps) {
  // Gradientes aleatórios para os cards
  const gradients = [
    "from-blue-500/10 to-purple-500/10",
    "from-green-500/10 to-teal-500/10",
    "from-orange-500/10 to-pink-500/10",
    "from-cyan-500/10 to-blue-500/10",
    "from-violet-500/10 to-fuchsia-500/10",
    "from-amber-500/10 to-orange-500/10",
  ];
  
  const gradient = gradients[profile.id % gradients.length];

  return (
    <Card 
      className={`hover:shadow-2xl hover:scale-105 transition-all duration-500 cursor-pointer group overflow-hidden border-2 hover:border-primary/50 bg-gradient-to-br ${gradient}`}
      onClick={onClick}
    >
      <CardContent className="p-6 relative">
        {/* Efeito de brilho no hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 group-hover:animate-shimmer" />
        
        <div className="flex flex-col items-center text-center space-y-4 relative z-10">
          {/* Foto do perfil com anel animado */}
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-purple-500 opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-500 animate-pulse" />
            <div className="relative w-28 h-28 rounded-full overflow-hidden ring-4 ring-primary/20 group-hover:ring-primary/60 transition-all duration-500">
              <img 
                src={profile.foto} 
                alt={profile.nome}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.nome)}&size=200&background=random`;
                }}
              />
            </div>
            {/* Badge de destaque */}
            <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full p-1.5 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
          </div>

          {/* Nome e cargo */}
          <div className="space-y-2 w-full">
            <h3 className="font-bold text-xl text-foreground group-hover:text-primary transition-colors duration-300">
              {profile.nome}
            </h3>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground bg-background/50 rounded-full px-3 py-1.5">
              <Briefcase className="w-4 h-4" />
              <span className="font-medium">{profile.cargo}</span>
            </div>
          </div>

          {/* Resumo com gradiente */}
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {profile.resumo}
          </p>

          {/* Localização e Área com ícones */}
          <div className="flex flex-wrap gap-2 justify-center w-full">
            <Badge variant="secondary" className="text-xs font-semibold shadow-sm">
              <MapPin className="w-3 h-3 mr-1" />
              {profile.localizacao}
            </Badge>
            <Badge variant="outline" className="text-xs font-semibold border-2">
              {profile.area}
            </Badge>
          </div>

          {/* Principais Skills com cores vibrantes */}
          <div className="flex flex-wrap gap-2 justify-center w-full pt-2">
            {profile.habilidadesTecnicas.slice(0, 3).map((skill, idx) => (
              <Badge 
                key={idx} 
                className="text-xs font-semibold bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary transition-all duration-300 shadow-md"
              >
                {skill}
              </Badge>
            ))}
            {profile.habilidadesTecnicas.length > 3 && (
              <Badge 
                className="text-xs font-semibold bg-gradient-to-r from-purple-500 to-pink-500 shadow-md"
              >
                +{profile.habilidadesTecnicas.length - 3} mais
              </Badge>
            )}
          </div>

          {/* Indicador de "clique para ver mais" */}
          <div className="text-xs text-primary/70 group-hover:text-primary font-medium pt-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span>Clique para ver detalhes</span>
            <span className="animate-bounce">→</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
