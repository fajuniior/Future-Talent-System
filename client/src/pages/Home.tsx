import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Users, Sparkles } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import ProfileCard from "@/components/ProfileCard";
import ProfileModal from "@/components/ProfileModal";
import SearchFilters from "@/components/SearchFilters";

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

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  
  // Estados de filtros
  const [searchTerm, setSearchTerm] = useState("");
  const [areaFilter, setAreaFilter] = useState("all");
  const [cidadeFilter, setCidadeFilter] = useState("all");
  const [techFilter, setTechFilter] = useState("all");

  // Carregar dados do JSON
  useEffect(() => {
    fetch("/profiles.json")
      .then((res) => res.json())
      .then((data) => setProfiles(data))
      .catch((err) => console.error("Erro ao carregar perfis:", err));
  }, []);

  // Extrair valores únicos para os filtros
  const areas = useMemo(() => {
    return Array.from(new Set(profiles.map((p) => p.area))).sort();
  }, [profiles]);

  const cidades = useMemo(() => {
    return Array.from(new Set(profiles.map((p) => p.localizacao))).sort();
  }, [profiles]);

  const tecnologias = useMemo(() => {
    const allTechs = profiles.flatMap((p) => p.habilidadesTecnicas);
    return Array.from(new Set(allTechs)).sort();
  }, [profiles]);

  // Filtrar perfis
  const filteredProfiles = useMemo(() => {
    return profiles.filter((profile) => {
      const matchesSearch = profile.nome
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesArea = areaFilter === "all" || profile.area === areaFilter;
      const matchesCidade =
        cidadeFilter === "all" || profile.localizacao === cidadeFilter;
      const matchesTech =
        techFilter === "all" ||
        profile.habilidadesTecnicas.includes(techFilter);

      return matchesSearch && matchesArea && matchesCidade && matchesTech;
    });
  }, [profiles, searchTerm, areaFilter, cidadeFilter, techFilter]);

  const handleCardClick = (profile: Profile) => {
    setSelectedProfile(profile);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header com gradiente */}
      <header className="border-b bg-gradient-to-r from-primary via-blue-600 to-purple-600 sticky top-0 z-50 shadow-lg">
        <div className="container py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-white/20 rounded-2xl blur-xl" />
                <div className="relative w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center ring-2 ring-white/30">
                  <Users className="w-8 h-8 text-white" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-3xl font-bold text-white drop-shadow-lg">
                    FTS Professional Network
                  </h1>
                  <Sparkles className="w-6 h-6 text-yellow-300 animate-pulse" />
                </div>
                <p className="text-sm text-white/90 font-medium mt-1">
                  Future Talent System - Conectando Talentos ao Futuro do Trabalho
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              aria-label="Alternar tema"
              className="bg-white/10 border-white/30 hover:bg-white/20 backdrop-blur-sm text-white"
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8 space-y-8">
        {/* Banner de boas-vindas */}
        <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl p-8 text-white shadow-2xl">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold mb-3">Bem-vindo à Rede do Futuro! 🚀</h2>
            <p className="text-lg text-white/90 leading-relaxed">
              Explore perfis de profissionais qualificados, descubra talentos em diversas áreas 
              e conecte-se com especialistas que estão moldando o futuro do trabalho. 
              Use os filtros abaixo para encontrar exatamente o que você procura!
            </p>
          </div>
        </div>

        {/* Filtros de busca */}
        <SearchFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          areaFilter={areaFilter}
          onAreaChange={setAreaFilter}
          cidadeFilter={cidadeFilter}
          onCidadeChange={setCidadeFilter}
          techFilter={techFilter}
          onTechChange={setTechFilter}
          areas={areas}
          cidades={cidades}
          tecnologias={tecnologias}
        />

        {/* Contador de resultados com design moderno */}
        <div className="flex items-center justify-between bg-card rounded-lg p-4 border-2 border-primary/20 shadow-sm">
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Profissionais Encontrados
          </h2>
          <span className="text-lg font-bold text-primary bg-primary/10 px-4 py-2 rounded-full">
            {filteredProfiles.length} {filteredProfiles.length === 1 ? "resultado" : "resultados"}
          </span>
        </div>

        {/* Grid de cards */}
        {filteredProfiles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProfiles.map((profile) => (
              <ProfileCard
                key={profile.id}
                profile={profile}
                onClick={() => handleCardClick(profile)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-card rounded-2xl border-2 border-dashed border-muted">
            <div className="max-w-md mx-auto space-y-4">
              <div className="w-20 h-20 mx-auto rounded-full bg-muted flex items-center justify-center">
                <Users className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Nenhum profissional encontrado</h3>
              <p className="text-muted-foreground">
                Tente ajustar os filtros ou realizar uma nova busca para encontrar profissionais.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Modal de detalhes */}
      <ProfileModal
        profile={selectedProfile}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />

      {/* Footer com gradiente */}
      <footer className="border-t bg-gradient-to-r from-primary/5 via-blue-500/5 to-purple-500/5 mt-16">
        <div className="container py-8">
          <div className="text-center space-y-2">
            <p className="text-sm font-semibold text-foreground">
              © 2025 FTS Professional Network - Future Talent System
            </p>
            <p className="text-xs text-muted-foreground">
              Global Solution 2025 | FIAP - Engenharia de Software
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
