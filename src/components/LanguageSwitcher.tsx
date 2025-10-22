import { Globe } from "lucide-react";
import { Button } from "./UI/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./UI/drop-downmenu"
import { useLanguage } from "@/context/useLanguage";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm">
          <Globe className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          onClick={() => setLanguage('en')}
          className={language === 'en' ? 'bg-gray-100' : ''}
        >
          <div className="flex items-center gap-3">
            <span className="text-xl">🇬🇧</span>
            <div>
              <p className="font-medium">English</p>
              <p className="text-xs text-gray-500">EN</p>
            </div>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setLanguage('ru')}
          className={language === 'ru' ? 'bg-gray-100' : ''}
        >
          <div className="flex items-center gap-3">
            <span className="text-xl">🇷🇺</span>
            <div>
              <p className="font-medium">Русский</p>
              <p className="text-xs text-gray-500">RU</p>
            </div>
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
