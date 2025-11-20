'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Star, Clock, Users, Leaf, Flame, Award } from 'lucide-react';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  dietary: string[];
  popular?: boolean;
  spicy?: boolean;
  chef_special?: boolean;
  rating: number;
}

export default function Restaurantmenu() {
  const [selectedCategory, setSelectedCategory] = useState('appetizers');
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const menuItems: MenuItem[] = [
    // Appetizers
    {
      id: '1',
      name: 'Burrata Caprese',
      description:
        'Creamy burrata cheese with heirloom tomatoes, fresh basil, and aged balsamic reduction',
      price: 18,
      image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=400&h=300&fit=crop',
      category: 'appetizers',
      dietary: ['vegetarian'],
      popular: true,
      rating: 4.8,
    },
    {
      id: '2',
      name: 'Crudo di Tonno',
      description: 'Yellowfin tuna crudo with citrus, avocado, and micro herbs',
      price: 24,
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop',
      category: 'appetizers',
      dietary: ['gluten-free'],
      chef_special: true,
      rating: 4.9,
    },
    {
      id: '3',
      name: 'Antipasto della Casa',
      description: 'Selection of cured meats, artisanal cheeses, olives, and roasted vegetables',
      price: 22,
      image: 'https://images.unsplash.com/photo-1571197119282-7c4e2b2d7c6d?w=400&h=300&fit=crop',
      category: 'appetizers',
      dietary: [],
      rating: 4.7,
    },
    // Mains
    {
      id: '4',
      name: 'Osso Buco alla Milanese',
      description: 'Braised veal shanks with saffron risotto and gremolata',
      price: 42,
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop',
      category: 'mains',
      dietary: ['gluten-free'],
      chef_special: true,
      rating: 4.9,
    },
    {
      id: '5',
      name: 'Branzino in Crosta',
      description: 'Mediterranean sea bass baked in herb salt crust with seasonal vegetables',
      price: 38,
      image: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=400&h=300&fit=crop',
      category: 'mains',
      dietary: ['gluten-free'],
      popular: true,
      rating: 4.8,
    },
    {
      id: '6',
      name: 'Pappardelle al Tartufo',
      description: 'House-made pappardelle with black truffle, parmigiano, and butter sauce',
      price: 34,
      image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop',
      category: 'mains',
      dietary: ['vegetarian'],
      rating: 4.7,
    },
    {
      id: '7',
      name: 'Bistecca alla Fiorentina',
      description: 'Dry-aged T-bone steak grilled over wood fire, serves two',
      price: 85,
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop',
      category: 'mains',
      dietary: [],
      spicy: true,
      rating: 4.9,
    },
    // Desserts
    {
      id: '8',
      name: 'Tiramisu della Nonna',
      description: 'Traditional tiramisu with espresso-soaked ladyfingers and mascarpone',
      price: 14,
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop',
      category: 'desserts',
      dietary: ['vegetarian'],
      popular: true,
      rating: 4.8,
    },
    {
      id: '9',
      name: 'Cannoli Siciliani',
      description: 'Crispy shells filled with sweet ricotta, candied fruits, and pistachios',
      price: 12,
      image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=400&h=300&fit=crop',
      category: 'desserts',
      dietary: ['vegetarian'],
      rating: 4.6,
    },
    {
      id: '10',
      name: 'Gelato Selection',
      description: 'Daily selection of artisanal gelato and sorbetto',
      price: 8,
      image: 'https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=400&h=300&fit=crop',
      category: 'desserts',
      dietary: ['vegetarian', 'gluten-free'],
      rating: 4.7,
    },
  ];

  const categories = [
    { id: 'appetizers', name: 'Antipasti', icon: '🥗' },
    { id: 'mains', name: 'Secondi Piatti', icon: '🍝' },
    { id: 'desserts', name: 'Dolci', icon: '🍰' },
  ];

  const filteredItems = menuItems.filter(item => item.category === selectedCategory);

  const getDietaryIcon = (dietary: string) => {
    switch (dietary) {
      case 'vegetarian':
        return <Leaf className="w-4 h-4 text-green-600" />;
      case 'gluten-free':
        return <Award className="w-4 h-4 text-blue-600" />;
      default:
        return null;
    }
  };

  return (
    <section id="restaurant-menu" className="bg-background py-20 lg:py-32">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent-foreground px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Star className="w-4 h-4 fill-current" />
            <span data-editable="menu-badge">Curated by Chef Marco</span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
            <span data-editable="menu-title">La Nostra</span>{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              <span data-editable="menu-title-accent">Menu</span>
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            <span data-editable="menu-description">
              A culinary journey through Italy's finest traditions, crafted with locally sourced
              ingredients and time-honored techniques
            </span>
          </p>
        </div>

        {/* Category Tabs */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto mb-12 bg-muted/50 p-1 rounded-xl">
            {categories.map(category => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <span className="text-lg">{category.icon}</span>
                <span className="hidden sm:inline">{category.name}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map(category => (
            <TabsContent key={category.id} value={category.id} className="mt-0">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {filteredItems.map((item, index) => (
                  <Card
                    key={item.id}
                    className="group overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 bg-card/50 backdrop-blur-sm"
                    onMouseEnter={() => setHoveredItem(item.id)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    <CardContent className="p-0">
                      <div className="flex flex-col sm:flex-row">
                        {/* Image */}
                        <div className="relative w-full sm:w-48 h-48 sm:h-40 overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                          {/* Badges */}
                          <div className="absolute top-3 left-3 flex flex-col gap-2">
                            {item.popular && (
                              <Badge className="bg-accent text-accent-foreground text-xs font-medium">
                                Popular
                              </Badge>
                            )}
                            {item.chef_special && (
                              <Badge className="bg-primary text-primary-foreground text-xs font-medium">
                                Chef's Special
                              </Badge>
                            )}
                            {item.spicy && (
                              <Badge variant="destructive" className="text-xs font-medium">
                                <Flame className="w-3 h-3 mr-1" />
                                Spicy
                              </Badge>
                            )}
                          </div>

                          {/* Rating */}
                          <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-xs font-medium text-foreground">
                              {item.rating}
                            </span>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 p-6">
                          <div className="flex items-start justify-between mb-3">
                            <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                              <span data-editable={`item-name-${item.id}`}>{item.name}</span>
                            </h3>
                            <div className="text-2xl font-bold text-primary ml-4">
                              <span data-editable={`item-price-${item.id}`}>${item.price}</span>
                            </div>
                          </div>

                          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                            <span data-editable={`item-description-${item.id}`}>
                              {item.description}
                            </span>
                          </p>

                          {/* Dietary Info */}
                          {item.dietary.length > 0 && (
                            <div className="flex items-center gap-2 mb-4">
                              {item.dietary.map(diet => (
                                <div key={diet} className="flex items-center gap-1">
                                  {getDietaryIcon(diet)}
                                  <span className="text-xs text-muted-foreground capitalize">
                                    {diet}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Action Button */}
                          <Button
                            size="sm"
                            className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 transform group-hover:scale-105"
                          >
                            Add to Order
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Bottom CTA */}
        <div className="text-center mt-16 pt-16 border-t border-border/50">
          <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8 lg:p-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
              <span data-editable="cta-title">Ready to Experience Bella Vista?</span>
            </h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              <span data-editable="cta-description">
                Reserve your table today and embark on an unforgettable culinary journey through the
                heart of Italy
              </span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3"
              >
                <Clock className="w-5 h-5 mr-2" />
                Make Reservation
              </Button>
              <Button variant="outline" size="lg" className="px-8 py-3">
                <Users className="w-5 h-5 mr-2" />
                Private Events
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
