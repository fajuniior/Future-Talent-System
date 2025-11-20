import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Globe, 
  Heart,
  MessageSquare,
  ThumbsUp,
  ExternalLink,
  Calendar,
  Code,
  Lightbulb,
  Target,
  Send
} from "lucide-react";
import { toast } from "sonner";
import TechIcon, { getTechColor } from "@/components/TechIcon";

interface Profile {
  id: number;
  nome: string;
  foto: string;
  cargo: string;
  resumo: string;
  localizacao: string;
  area: string;
  habilidadesTecnicas: string[];
  softSkills: string[];
  experiencias: Array<{
    empresa: string;
    cargo: string;
    inicio: string;
    fim: string;
    descricao: string;
  }>;
  formacao: Array<{
    curso: string;
    instituicao: string;
    ano: number;
  }>;
  projetos: Array<{
    titulo: string;
    link: string;
    descricao: string;
  }>;
  certificacoes: string[];
  idiomas: Array<{
    idioma: string;
    nivel: string;
  }>;
  areasInteresse: string[];
}

interface ProfileModalProps {
  profile: Profile | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ProfileModal({ profile, open, onOpenChange }: ProfileModalProps) {
  const [showMessageBox, setShowMessageBox] = useState(false);
  const [message, setMessage] = useState("");

  if (!profile) return null;

  const handleRecommend = () => {
    toast.success(`Você recomendou ${profile.nome}!`, {
      description: "A recomendação foi enviada com sucesso.",
      duration: 3000,
    });
  };

  const handleSendMessage = () => {
    if (!message.trim()) {
      toast.error("Digite uma mensagem", {
        description: "O campo de mensagem não pode estar vazio.",
      });
      return;
    }

    toast.success("Mensagem enviada!", {
      description: `Sua mensagem para ${profile.nome} foi enviada com sucesso.`,
      duration: 3000,
    });
    
    setMessage("");
    setShowMessageBox(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[80vh] overflow-hidden p-0 gap-0">
        <DialogHeader className="sr-only">
          <DialogTitle>Perfil de {profile.nome}</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col md:flex-row h-full max-h-[80vh]">
          {/* Coluna Esquerda - Informações Principais */}
          <div className="md:w-1/3 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 p-6 text-white flex flex-col">
            <div className="flex flex-col items-center text-center space-y-4">
              {/* Foto */}
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-white/20 blur-xl" />
                <img 
                  src={profile.foto} 
                  alt={profile.nome}
                  className="relative w-28 h-28 rounded-full object-cover ring-4 ring-white/50 shadow-2xl"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.nome)}&size=200&background=random`;
                  }}
                />
              </div>

              {/* Nome e cargo */}
              <div className="space-y-2">
                <h2 className="text-2xl font-bold drop-shadow-lg">{profile.nome}</h2>
                <div className="flex items-center justify-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  <span className="font-medium">{profile.cargo}</span>
                </div>
              </div>

              {/* Resumo */}
              <p className="text-white/90 text-sm">{profile.resumo}</p>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 justify-center">
                <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm text-xs">
                  <MapPin className="w-3 h-3 mr-1" />
                  {profile.localizacao}
                </Badge>
                <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm text-xs">
                  {profile.area}
                </Badge>
              </div>

              {/* Botões */}
              <div className="flex flex-col gap-2 w-full pt-2">
                <Button 
                  onClick={handleRecommend} 
                  size="sm"
                  className="w-full bg-white text-primary hover:bg-white/90 shadow-lg"
                >
                  <ThumbsUp className="w-4 h-4 mr-2" />
                  Recomendar
                </Button>
                <Button 
                  onClick={() => setShowMessageBox(!showMessageBox)} 
                  size="sm"
                  variant="outline" 
                  className="w-full bg-white/10 text-white border-white/30 hover:bg-white/20 backdrop-blur-sm shadow-lg"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Enviar Mensagem
                </Button>
              </div>

              {/* Campo de Mensagem */}
              {showMessageBox && (
                <div className="w-full space-y-2 pt-2 animate-in fade-in slide-in-from-top-2 duration-300">
                  <Textarea
                    placeholder="Digite sua mensagem..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="min-h-[100px] bg-white/10 border-white/30 text-white placeholder:text-white/60 resize-none"
                  />
                  <Button 
                    onClick={handleSendMessage}
                    size="sm"
                    className="w-full bg-white text-primary hover:bg-white/90"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Enviar
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Coluna Direita - Detalhes */}
          <div className="md:w-2/3 overflow-y-auto bg-background">
            <div className="p-6 space-y-6">
              {/* Habilidades Técnicas */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                    <Code className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold">Tecnologias & Ferramentas</h3>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {profile.habilidadesTecnicas.map((skill, idx) => (
                    <div 
                      key={idx}
                      className="bg-gradient-to-br from-primary/5 to-blue-500/5 border border-primary/20 hover:border-primary/50 rounded-lg p-3 flex flex-col items-center gap-2 text-center transition-all duration-200 hover:scale-105 hover:shadow-md"
                    >
                      <TechIcon techName={skill} className="w-8 h-8" style={{ color: getTechColor(skill) }} />
                      <span className="font-medium text-xs">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Soft Skills */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold">Soft Skills</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {profile.softSkills.map((skill, idx) => (
                    <Badge 
                      key={idx} 
                      variant="secondary"
                      className="text-xs"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Experiências */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold">Experiência Profissional</h3>
                </div>
                <div className="space-y-3">
                  {profile.experiencias.slice(0, 2).map((exp, idx) => (
                    <div 
                      key={idx} 
                      className="border-l-2 border-primary pl-3 py-2 space-y-1"
                    >
                      <h4 className="font-bold text-sm">{exp.cargo}</h4>
                      <p className="text-xs font-semibold text-primary">{exp.empresa}</p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        <span>{exp.inicio} - {exp.fim}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{exp.descricao}</p>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Grid de 2 colunas para Formação e Certificações */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Formação */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center">
                      <GraduationCap className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="text-base font-bold">Formação</h3>
                  </div>
                  {profile.formacao.slice(0, 2).map((form, idx) => (
                    <div 
                      key={idx} 
                      className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-3 space-y-1"
                    >
                      <h4 className="font-bold text-sm">{form.curso}</h4>
                      <p className="text-xs text-muted-foreground">{form.instituicao}</p>
                      <p className="text-xs text-muted-foreground">Ano: {form.ano}</p>
                    </div>
                  ))}
                </div>

                {/* Certificações */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                      <Award className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="text-base font-bold">Certificações</h3>
                  </div>
                  <div className="space-y-2">
                    {profile.certificacoes.slice(0, 3).map((cert, idx) => (
                      <div 
                        key={idx}
                        className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border border-amber-200 dark:border-amber-800 rounded-md p-2 flex items-center gap-2"
                      >
                        <Award className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                        <span className="text-xs font-medium">{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <Separator />

              {/* Grid de 2 colunas para Idiomas e Áreas de Interesse */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Idiomas */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                      <Globe className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="text-base font-bold">Idiomas</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {profile.idiomas.map((idioma, idx) => (
                      <Badge 
                        key={idx} 
                        className="text-xs bg-gradient-to-r from-cyan-500 to-blue-500 text-white"
                      >
                        {idioma.idioma} - {idioma.nivel}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Áreas de Interesse */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
                      <Target className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="text-base font-bold">Áreas de Interesse</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {profile.areasInteresse.slice(0, 6).map((area, idx) => (
                      <Badge 
                        key={idx} 
                        variant="outline"
                        className="text-xs"
                      >
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Projetos */}
              {profile.projetos.length > 0 && (
                <>
                  <Separator />
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center">
                        <Lightbulb className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="text-base font-bold">Projetos em Destaque</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {profile.projetos.slice(0, 2).map((proj, idx) => (
                        <div 
                          key={idx} 
                          className="bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20 border border-green-200 dark:border-green-800 rounded-lg p-3 space-y-1"
                        >
                          <div className="flex items-center justify-between">
                            <h4 className="font-bold text-sm">{proj.titulo}</h4>
                            <a 
                              href={proj.link} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-primary hover:text-primary/80"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </div>
                          <p className="text-xs text-muted-foreground">{proj.descricao}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
