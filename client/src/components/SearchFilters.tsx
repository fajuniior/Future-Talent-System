import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";

interface SearchFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  areaFilter: string;
  onAreaChange: (value: string) => void;
  cidadeFilter: string;
  onCidadeChange: (value: string) => void;
  techFilter: string;
  onTechChange: (value: string) => void;
  areas: string[];
  cidades: string[];
  tecnologias: string[];
}

export default function SearchFilters({
  searchTerm,
  onSearchChange,
  areaFilter,
  onAreaChange,
  cidadeFilter,
  onCidadeChange,
  techFilter,
  onTechChange,
  areas,
  cidades,
  tecnologias,
}: SearchFiltersProps) {
  return (
    <div className="space-y-4 p-6 bg-card rounded-lg border shadow-sm">
      {/* Busca por nome */}
      <div className="space-y-2">
        <Label htmlFor="search">Buscar por nome</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            id="search"
            type="text"
            placeholder="Digite o nome do profissional..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Filtros */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Filtro por Área */}
        <div className="space-y-2">
          <Label htmlFor="area">Área / Setor</Label>
          <Select value={areaFilter} onValueChange={onAreaChange}>
            <SelectTrigger id="area">
              <SelectValue placeholder="Todas as áreas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as áreas</SelectItem>
              {areas.map((area) => (
                <SelectItem key={area} value={area}>
                  {area}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Filtro por Cidade */}
        <div className="space-y-2">
          <Label htmlFor="cidade">Cidade</Label>
          <Select value={cidadeFilter} onValueChange={onCidadeChange}>
            <SelectTrigger id="cidade">
              <SelectValue placeholder="Todas as cidades" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as cidades</SelectItem>
              {cidades.map((cidade) => (
                <SelectItem key={cidade} value={cidade}>
                  {cidade}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Filtro por Tecnologia */}
        <div className="space-y-2">
          <Label htmlFor="tech">Tecnologia</Label>
          <Select value={techFilter} onValueChange={onTechChange}>
            <SelectTrigger id="tech">
              <SelectValue placeholder="Todas as tecnologias" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as tecnologias</SelectItem>
              {tecnologias.map((tech) => (
                <SelectItem key={tech} value={tech}>
                  {tech}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
