import React, { useState } from "react";
import {
  ArrowLeft,
  Download,
  Star,
  Users,
  Shield,
  Zap,
  Eye,
  Lock,
  Clock,
  Bookmark,
  Search,
  Image,
  CheckCircle,
  ExternalLink,
} from "lucide-react";

interface Extension {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  icon: React.ReactNode;
  rating: number;
  users: string;
  category: string;
  features: string[];
  screenshots: string[];
  version: string;
  size: string;
  permissions: string[];
  downloadUrl: string; // NOVO CAMPO ADICIONADO
}

const extensions: Extension[] = [
  {
    id: "instagram-link-extractor",
    name: "Instagram Link Extractor 1.0",
    description:
      "Extrai e copia links do Instagram dos resultados de busca da plataforma PhantomBuster.",
    longDescription:
      "Extrai e copia links do Instagram dos resultados de busca da plataforma PhantomBuster.",
    icon: <Zap className="h-8 w-8 text-blue-600" />,
    rating: 4.8,
    users: "50.000+",
    category: "Todas",
    features: ["Extração de perfil", "Coloca lista na áre de tranferência"],
    screenshots: [
      "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=400",
      "https://images.pexels.com/photos/590016/pexels-photo-590016.jpg?auto=compress&cs=tinysrgb&w=400",
    ],
    version: "2.1.0",
    size: "1.2 MB",
    permissions: ["Acesso a abas ativas", "Armazenamento local"],
    downloadUrl: "https://drive.google.com/file/d/10Jrcyzwf-c9Dak1_V-G7nI9lWVRfwkDD/view?usp=sharing" // NOVO LINK
  },
];

const categories = ["Todas"];

interface ExtensionsPageProps {
  onBack: () => void;
}

const ExtensionsPage: React.FC<ExtensionsPageProps> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [selectedExtension, setSelectedExtension] = useState<Extension | null>(
    null
  );

  const filteredExtensions =
    selectedCategory === "Todas"
      ? extensions
      : extensions.filter((ext) => ext.category === selectedCategory);

  // FUNÇÃO ATUALIZADA
  const handleDownload = (url: string) => {
    window.open(url, "_blank");
  };

  if (selectedExtension) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Código existente... */}
        
        {/* Botão na visualização de detalhes */}
        <button
          onClick={() => handleDownload(selectedExtension.downloadUrl)} // ATUALIZADO
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 mb-6"
        >
          <Download className="h-5 w-5" />
          <span>Instalar Extensão</span>
        </button>
        
        {/* Restante do código... */}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Código existente... */}
      
      {/* Botões na visualização de lista */}
      <div className="flex space-x-3">
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleDownload(extension.downloadUrl); // ATUALIZADO
          }}
          className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2"
        >
          <Download className="h-4 w-4" />
          <span>Instalar</span>
        </button>
        {/* Restante do código... */}
      </div>
      
      {/* Restante do código... */}
    </div>
  );
};

export default ExtensionsPage;
