import json
import random

# Dados para geração
nomes = ["Ana Silva", "Bruno Costa", "Carlos Oliveira", "Diana Santos", "Eduardo Lima", 
         "Fernanda Alves", "Gabriel Rocha", "Helena Martins", "Igor Ferreira", "Julia Souza",
         "Kevin Barbosa", "Laura Mendes", "Marcos Ribeiro", "Natalia Cardoso", "Otavio Pinto",
         "Patricia Gomes", "Rafael Dias", "Sabrina Moura", "Thiago Nunes", "Ursula Freitas",
         "Victor Campos", "Wanda Araujo", "Xavier Teixeira", "Yasmin Correia", "Zeca Monteiro",
         "Amanda Pereira", "Bernardo Vieira", "Camila Castro", "Daniel Ramos", "Elisa Cunha",
         "Felipe Azevedo", "Giovana Lopes", "Henrique Melo", "Isabela Carvalho", "João Barros",
         "Karina Farias", "Leonardo Moraes", "Mariana Duarte", "Nicolas Batista", "Olivia Rodrigues",
         "Paulo Santana", "Quezia Macedo", "Rodrigo Nascimento", "Sofia Cavalcanti", "Tiago Rezende",
         "Valentina Fonseca", "Wagner Pires", "Xuxa Tavares", "Yuri Andrade", "Zilda Nogueira",
         "Andre Borges", "Beatriz Siqueira", "Cesar Guimaraes", "Debora Amaral", "Emerson Viana",
         "Fabiana Pacheco", "Gustavo Medeiros", "Heloisa Braga", "Ivan Lacerda", "Juliana Coelho"]

cargos = ["Engenheiro de Software", "Analista de Dados", "Designer UX/UI", "Gerente de Projetos",
          "Desenvolvedor Full Stack", "Cientista de Dados", "Arquiteto de Soluções", "Product Manager",
          "DevOps Engineer", "Especialista em IA", "Consultor de TI", "Analista de Segurança",
          "Desenvolvedor Mobile", "Tech Lead", "Scrum Master", "Analista de Business Intelligence",
          "Engenheiro de Machine Learning", "Designer de Produto", "Coordenador de Inovação",
          "Especialista em Cloud Computing"]

resumos = ["Especialista em transformação digital", "Apaixonado por inovação tecnológica",
           "Focado em soluções escaláveis", "Líder em projetos ágeis", "Expert em análise de dados",
           "Criativo e orientado a resultados", "Profissional com visão estratégica",
           "Entusiasta de novas tecnologias", "Comprometido com excelência", "Solucionador de problemas complexos"]

cidades = ["São Paulo/SP", "Rio de Janeiro/RJ", "Belo Horizonte/MG", "Brasília/DF", "Curitiba/PR",
           "Porto Alegre/RS", "Salvador/BA", "Fortaleza/CE", "Recife/PE", "Manaus/AM",
           "Campinas/SP", "Florianópolis/SC", "Goiânia/GO", "Vitória/ES", "Santos/SP"]

areas = ["Desenvolvimento", "Design", "TI", "Saúde", "Educação", "Finanças", "Marketing",
         "Engenharia", "Ciência de Dados", "Inteligência Artificial", "Segurança da Informação",
         "Cloud Computing", "DevOps", "Mobile", "Web"]

tecnologias = ["Python", "JavaScript", "React", "Node.js", "TypeScript", "Java", "C#", "SQL",
               "MongoDB", "PostgreSQL", "Docker", "Kubernetes", "AWS", "Azure", "Git",
               "TensorFlow", "PyTorch", "Figma", "Adobe XD", "Angular", "Vue.js", "Flutter",
               "Swift", "Kotlin", "Go", "Rust", "GraphQL", "Redis", "Elasticsearch"]

soft_skills = ["Comunicação", "Liderança", "Trabalho em equipe", "Resolução de problemas",
               "Pensamento crítico", "Criatividade", "Adaptabilidade", "Gestão de tempo",
               "Empatia", "Negociação", "Resiliência", "Proatividade", "Colaboração",
               "Inteligência emocional", "Mentoria"]

hobbies = ["Leitura", "Música", "Esportes", "Viagens", "Fotografia", "Culinária", "Games",
           "Cinema", "Teatro", "Yoga", "Meditação", "Voluntariado", "Pintura", "Corrida",
           "Ciclismo", "Natação", "Xadrez", "Podcasts", "Jardinagem", "Astronomia"]

empresas = ["TechCorp", "InnovaSoft", "DataVision", "CloudSystems", "FutureTech", "SmartSolutions",
            "DigitalWave", "CodeMasters", "AILabs", "CyberSecure", "WebDynamics", "MobileTech",
            "QuantumDev", "NexusIT", "PrimeCode", "AlphaData", "BetaSoft", "GammaTech"]

cursos = ["Engenharia de Software", "Ciência da Computação", "Análise de Sistemas",
          "Design Digital", "Gestão de TI", "Engenharia de Dados", "Segurança da Informação",
          "Sistemas de Informação", "Engenharia da Computação", "Design de Interação",
          "MBA em Gestão de Projetos", "MBA em Transformação Digital", "Mestrado em IA",
          "Pós-graduação em DevOps", "Especialização em UX Design"]

instituicoes = ["FIAP", "USP", "UNICAMP", "PUC-SP", "Mackenzie", "UFRJ", "UFMG", "UFRGS",
                "UnB", "UFSC", "ITA", "IME", "FGV", "Insper", "ESPM"]

certificacoes = ["AWS Certified Solutions Architect", "Google Cloud Professional", 
                 "Microsoft Azure Administrator", "Certified Scrum Master", "PMP",
                 "CISSP", "CompTIA Security+", "Kubernetes Administrator", "Docker Certified",
                 "Oracle Certified Professional", "Salesforce Certified", "HubSpot Certified"]

idiomas_lista = ["Inglês", "Espanhol", "Francês", "Alemão", "Italiano", "Mandarim", "Japonês"]
niveis = ["Básico", "Intermediário", "Avançado", "Fluente"]

areas_interesse = ["IA Ética", "Educação", "Sustentabilidade", "Saúde Digital", "Fintech",
                   "Blockchain", "IoT", "Realidade Virtual", "Cibersegurança", "Big Data",
                   "Automação", "Robótica", "Biotecnologia", "Energias Renováveis"]

profiles = []

for i in range(1, 61):
    profile = {
        "id": i,
        "nome": nomes[i-1],
        "foto": f"./images/foto{i}.jpg",
        "cargo": random.choice(cargos),
        "resumo": random.choice(resumos),
        "localizacao": random.choice(cidades),
        "area": random.choice(areas),
        "habilidadesTecnicas": random.sample(tecnologias, random.randint(4, 8)),
        "softSkills": random.sample(soft_skills, random.randint(3, 6)),
        "experiencias": [
            {
                "empresa": random.choice(empresas),
                "cargo": random.choice(cargos),
                "inicio": f"{random.randint(2018, 2022)}-{random.randint(1, 12):02d}-01",
                "fim": f"{random.randint(2023, 2024)}-{random.randint(1, 12):02d}-01" if random.random() > 0.3 else "Atual",
                "descricao": "Desenvolvimento de soluções inovadoras e liderança de projetos estratégicos."
            }
            for _ in range(random.randint(1, 3))
        ],
        "formacao": [
            {
                "curso": random.choice(cursos),
                "instituicao": random.choice(instituicoes),
                "ano": random.randint(2015, 2024)
            }
            for _ in range(random.randint(1, 2))
        ],
        "projetos": [
            {
                "titulo": f"Projeto {random.choice(['Web', 'Mobile', 'Cloud', 'AI'])} {random.randint(1, 100)}",
                "link": f"https://github.com/user/projeto{random.randint(1, 100)}",
                "descricao": "Sistema inovador com foco em escalabilidade e performance."
            }
            for _ in range(random.randint(1, 3))
        ],
        "certificacoes": random.sample(certificacoes, random.randint(1, 4)),
        "idiomas": [
            {
                "idioma": idioma,
                "nivel": random.choice(niveis)
            }
            for idioma in random.sample(idiomas_lista, random.randint(2, 4))
        ],
        "areasInteresse": random.sample(areas_interesse, random.randint(2, 5))
    }
    profiles.append(profile)

# Salvar JSON
with open('client/public/profiles.json', 'w', encoding='utf-8') as f:
    json.dump(profiles, f, ensure_ascii=False, indent=2)

print(f"✅ Arquivo profiles.json criado com {len(profiles)} perfis!")
