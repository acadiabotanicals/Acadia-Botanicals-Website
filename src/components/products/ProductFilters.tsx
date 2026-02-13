"use client"

import React from 'react'
import { X, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { PRODUCT_CATEGORIES, EFFECT_TAGS, POTENCY_LEVELS } from '@/lib/constants'

interface ProductFiltersProps {
  selectedCategory: string | null
  selectedEffects: string[]
  selectedPotency: string | null
  onCategoryChange: (category: string | null) => void
  onEffectsChange: (effects: string[]) => void
  onPotencyChange: (potency: string | null) => void
  onClearAll: () => void
  totalResults: number
}

export function ProductFilters({
  selectedCategory,
  selectedEffects,
  selectedPotency,
  onCategoryChange,
  onEffectsChange,
  onPotencyChange,
  onClearAll,
  totalResults,
}: ProductFiltersProps) {
  const hasFilters = selectedCategory || selectedEffects.length > 0 || selectedPotency

  const toggleEffect = (effect: string) => {
    if (selectedEffects.includes(effect)) {
      onEffectsChange(selectedEffects.filter((e) => e !== effect))
    } else {
      onEffectsChange([...selectedEffects, effect])
    }
  }

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h3 className="font-serif text-lg font-semibold text-charcoal mb-3">Category</h3>
        <div className="space-y-2">
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(selectedCategory === cat.id ? null : cat.id)}
              className={`w-full text-left px-3 py-2 rounded-md font-sans text-sm transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-forest text-cream'
                  : 'text-charcoal hover:bg-cream-300'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Effects */}
      <div>
        <h3 className="font-serif text-lg font-semibold text-charcoal mb-3">Effects</h3>
        <div className="space-y-2">
          {EFFECT_TAGS.map((effect) => (
            <div key={effect} className="flex items-center space-x-2">
              <Checkbox
                id={`effect-${effect}`}
                checked={selectedEffects.includes(effect)}
                onCheckedChange={() => toggleEffect(effect)}
              />
              <Label htmlFor={`effect-${effect}`} className="font-sans text-sm cursor-pointer">
                {effect}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Potency */}
      <div>
        <h3 className="font-serif text-lg font-semibold text-charcoal mb-3">Potency Level</h3>
        <div className="space-y-2">
          {POTENCY_LEVELS.map((level) => (
            <button
              key={level.id}
              onClick={() => onPotencyChange(selectedPotency === level.id ? null : level.id)}
              className={`w-full text-left px-3 py-2 rounded-md font-sans text-sm transition-colors ${
                selectedPotency === level.id
                  ? 'bg-forest text-cream'
                  : 'text-charcoal hover:bg-cream-300'
              }`}
            >
              <span className="font-medium">{level.label}</span>
              <p className="text-xs opacity-70 mt-0.5">{level.description}</p>
            </button>
          ))}
        </div>
      </div>

      {hasFilters && (
        <>
          <Separator />
          <Button variant="outline" onClick={onClearAll} className="w-full">
            <X className="h-4 w-4 mr-2" /> Clear All Filters
          </Button>
        </>
      )}
    </div>
  )

  return (
    <>
      {/* Desktop filters */}
      <aside className="hidden lg:block w-64 flex-shrink-0">
        <div className="sticky top-24">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl font-semibold text-charcoal">Filters</h2>
            <span className="font-sans text-sm text-charcoal-light">{totalResults} products</span>
          </div>
          <FilterContent />
        </div>
      </aside>

      {/* Mobile filters */}
      <div className="lg:hidden mb-4 flex items-center gap-3">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4" /> Filters
              {hasFilters && (
                <Badge variant="default" className="ml-1 h-5 w-5 p-0 flex items-center justify-center text-[10px]">
                  {(selectedCategory ? 1 : 0) + selectedEffects.length + (selectedPotency ? 1 : 0)}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px] bg-cream overflow-y-auto">
            <SheetHeader>
              <SheetTitle className="font-serif text-xl">Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>
        <span className="font-sans text-sm text-charcoal-light">{totalResults} products</span>
        {/* Active filter badges */}
        {hasFilters && (
          <div className="flex flex-wrap gap-1">
            {selectedCategory && (
              <Badge variant="secondary" className="cursor-pointer" onClick={() => onCategoryChange(null)}>
                {selectedCategory} <X className="h-3 w-3 ml-1" />
              </Badge>
            )}
            {selectedEffects.map(e => (
              <Badge key={e} variant="secondary" className="cursor-pointer" onClick={() => toggleEffect(e)}>
                {e} <X className="h-3 w-3 ml-1" />
              </Badge>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
