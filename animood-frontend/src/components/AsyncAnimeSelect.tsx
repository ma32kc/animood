import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { AnimeService, type AnimeResource } from '../api';
import { Loader2, Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from '@/components/ui/command';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';

interface Props {
    value?: number;
    selectedAnime?: AnimeResource;
    isLoading?: boolean;
    onChange: (animeId: number | undefined) => void;
}

export default function AsyncAnimeSelect({ value, selectedAnime, isLoading = false, onChange }: Props) {
    const { i18n } = useTranslation();
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState('');
    const [animeList, setAnimeList] = useState<AnimeResource[]>([]);

    const { refetch, isFetching } = useQuery({
        queryKey: ['animeSearch', search],
        queryFn: async () => {
            const response = await AnimeService.getAnimeList(0, 50, search);
            setAnimeList(response.data ?? []);
            return response;
        },
        enabled: false,
    });

    useEffect(() => {
        const delay = setTimeout(() => {
            if (search.trim().length >= 2) {
                refetch();
            } else {
                setAnimeList([]);
            }
        }, 300);
        return () => clearTimeout(delay);
    }, [search, refetch]);

    const getLocalizedTitle = (anime: AnimeResource) => {
        const lang = i18n.language;
        if (lang === 'ru-RU') return anime.title_ru || anime.title_en || anime.title;
        return anime.title_en || anime.title_ru || anime.title;
    };

    return (
        <Popover
            open={open}
            onOpenChange={(isOpen) => {
                setOpen(isOpen);
                if (isOpen && search.trim().length >= 2) {
                    refetch();
                }
            }}
        >
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className={cn(
                        "w-full flex justify-between items-center",
                        "bg-white/10 border-white/20 text-white",
                        "hover:bg-white/20 hover:text-white",
                        "transition-colors duration-200 ease-in-out"
                    )}
                    disabled={isLoading}
                    type="button"
                >
                    <div className="flex items-center gap-2 flex-1 min-w-0 truncate">
                        {isLoading ? (
                            <>
                                <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                                <span className="truncate">Загрузка аниме...</span>
                            </>
                        ) : selectedAnime ? (
                            <span className="truncate">{getLocalizedTitle(selectedAnime)}</span>
                        ) : (
                            <span className="text-muted-foreground">Выберите аниме...</span>
                        )}
                    </div>
                    {selectedAnime && !isLoading && (
                        <button
                            type="button"
                            className="p-0 m-0 border-none bg-transparent cursor-pointer flex-shrink-0 flex items-center justify-center h-5 w-5"
                            onClick={(e) => {
                                e.stopPropagation();
                                onChange(undefined);
                            }}
                            aria-label="Очистить выбор"
                        >
                            <X className="h-4 w-4 text-muted-foreground hover:text-foreground transition-colors" />
                        </button>
                    )}
                </Button>
            </PopoverTrigger>
            <PopoverContent
                forceMount
                className="w-full p-0"
                align="start"
                side="bottom"
                sideOffset={4}
            >
                <Command shouldFilter={false}>
                    <CommandInput
                        placeholder="Введите название..."
                        className="h-9"
                        value={search}
                        onValueChange={setSearch}
                        autoFocus
                    />
                    <CommandList className="max-h-60 overflow-y-auto">
                        {isFetching && (
                            <CommandItem disabled className="opacity-70">
                                <Loader2 className="animate-spin mr-2 h-4 w-4" /> Загрузка...
                            </CommandItem>
                        )}
                        {!isFetching && animeList.length === 0 && search.trim().length >= 2 && (
                            <CommandEmpty>Аниме не найдено.</CommandEmpty>
                        )}
                        <CommandGroup>
                            {animeList.map((anime) => {
                                const isSelected = value === anime.id;
                                return (
                                    <CommandItem
                                        key={anime.id}
                                        value={anime.id.toString()}
                                        onSelect={(currentValue) => {
                                            onChange(parseInt(currentValue));
                                            setOpen(false);
                                        }}
                                        className={cn(
                                            'cursor-pointer flex items-center justify-between gap-2 truncate px-2 py-1',
                                            isSelected
                                                ? 'bg-muted text-primary'
                                                : 'hover:bg-muted hover:!text-primary' // ! важен для переопределения
                                        )}
                                    >
                                        {getLocalizedTitle(anime)}
                                        <Check
                                            className={cn(
                                                'h-4 w-4 transition-opacity duration-200',
                                                isSelected ? 'opacity-100' : 'opacity-0'
                                            )}
                                        />
                                    </CommandItem>
                                );
                            })}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
}
