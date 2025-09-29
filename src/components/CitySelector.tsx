import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { MapPin, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { odishaCitiesData } from '@/services/weatherService';
import { useLanguage } from '@/contexts/LanguageContext';

interface CitySelectorProps {
  value: string;
  onChange: (city: string) => void;
  placeholder?: string;
  className?: string;
}

const CitySelector = ({ value, onChange, placeholder = "Select city...", className }: CitySelectorProps) => {
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const { language } = useLanguage();

  const filteredCities = odishaCitiesData.filter(cityData =>
    cityData[language].toLowerCase().includes(searchValue.toLowerCase()) ||
    cityData.en.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn("justify-between", className)}
        >
          <div className="flex items-center space-x-2">
            <MapPin size={16} />
            <span>{value || placeholder}</span>
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-0">
        <Command>
          <CommandInput 
            placeholder="Search cities..." 
            value={searchValue}
            onValueChange={setSearchValue}
          />
          <CommandList>
            <CommandEmpty>No city found.</CommandEmpty>
            <CommandGroup>
              {filteredCities.map((cityData) => (
                <CommandItem
                  key={cityData.en}
                  value={cityData.en}
                  onSelect={(currentValue) => {
                    onChange(currentValue === value ? '' : currentValue);
                    setOpen(false);
                    setSearchValue('');
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === cityData.en ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {cityData[language]}
                </CommandItem>
              ))}
              {searchValue && !filteredCities.some(city => city.en.toLowerCase() === searchValue.toLowerCase()) && (
                <CommandItem
                  value={searchValue}
                  onSelect={() => {
                    onChange(searchValue);
                    setOpen(false);
                    setSearchValue('');
                  }}
                >
                  <MapPin className="mr-2 h-4 w-4" />
                  {searchValue} (Custom)
                </CommandItem>
              )}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default CitySelector;