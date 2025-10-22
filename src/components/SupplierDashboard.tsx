import { useState } from "react";
import { Search, Filter, Clock, Package, MapPin, Send, FileText, TrendingUp, MessageSquare, CheckCircle } from "lucide-react";
import { Button } from "./UI/button";
import { Card } from "./UI/card";
import { Input } from "./UI/input";
import { Tabs, TabsList, TabsTrigger } from "./UI/tabs";
import { Badge } from "./UI/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./UI/dialog";
import { Label } from "./UI/label";
import { Textarea } from "./UI/textarea";
import { Avatar, AvatarFallback } from "./UI/avatar";

interface SupplierDashboardProps {
  onNavigate: (view: string) => void;
}

const mockOpenRFQs = [
  {
    id: 1,
    title: "Contract manufacturer needed for enzyme face wash",
    brand: "GlowNaturals",
    brandInitials: "GN",
    description: "Looking for experienced CMO to produce enzyme-based facial cleanser. Target: 10,000 units initial order.",
    quantity: "10,000 units",
    category: "Skincare",
    deadline: "2025-10-25",
    posted: "2 days ago",
    location: "USA",
    budget: "$10,000 - $15,000",
    requirements: ["GMP Certified", "FDA Registered", "Enzyme expertise"]
  },
  {
    id: 2,
    title: "Looking for partner to produce 10,000 lip balms",
    brand: "Pure Lips Co.",
    brandInitials: "PL",
    description: "Natural lip balm formulation ready. Need manufacturer with organic certification.",
    quantity: "10,000 units",
    category: "Color Cosmetics",
    deadline: "2025-10-30",
    posted: "1 day ago",
    location: "USA",
    budget: "$8,000 - $12,000",
    requirements: ["Organic Certified", "Cruelty Free", "Small batch capability"]
  },
  {
    id: 3,
    title: "Custom serum production with peptides",
    brand: "AgeDefiance Lab",
    brandInitials: "AD",
    description: "Anti-aging serum with specific peptide complex. MOQ 5,000 units.",
    quantity: "5,000 units",
    category: "Skincare",
    deadline: "2025-11-05",
    posted: "5 hours ago",
    location: "USA / EU",
    budget: "$15,000 - $20,000",
    requirements: ["ISO 22716", "Peptide formulation experience", "Airless packaging"]
  },
  {
    id: 4,
    title: "Body butter manufacturing - vegan formula",
    brand: "Earth Body",
    brandInitials: "EB",
    description: "Seeking manufacturer for vegan body butter. Leaping Bunny certification required.",
    quantity: "8,000 units",
    category: "Body Care",
    deadline: "2025-11-01",
    posted: "3 days ago",
    location: "USA",
    budget: "$7,000 - $10,000",
    requirements: ["Vegan Certified", "Leaping Bunny", "Sustainable packaging"]
  }
];

const mockMyOffers = [
  {
    id: 1,
    rfqTitle: "Contract manufacturer needed for enzyme face wash",
    brand: "GlowNaturals",
    brandInitials: "GN",
    status: "pending",
    submittedDate: "2025-10-10",
    price: "$11,500",
    leadTime: "8-10 weeks"
  },
  {
    id: 2,
    rfqTitle: "Hair serum with botanical extracts",
    brand: "Mane Beauty",
    brandInitials: "MB",
    status: "accepted",
    submittedDate: "2025-10-05",
    price: "$9,800",
    leadTime: "6-8 weeks"
  },
  {
    id: 3,
    rfqTitle: "Organic face moisturizer production",
    brand: "Botanica",
    brandInitials: "BT",
    status: "declined",
    submittedDate: "2025-10-01",
    price: "$13,200",
    leadTime: "10-12 weeks"
  }
];

export function SupplierDashboard({ onNavigate }: SupplierDashboardProps) {
  const [selectedTab, setSelectedTab] = useState("open");
  const [selectedRFQ, setSelectedRFQ] = useState<number | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl mb-2">
            {selectedTab === "open" ? "Open RFQs" : "My Offers"}
          </h1>
          <p className="text-muted-foreground">
            {selectedTab === "open" 
              ? "Browse and bid on manufacturing requests from beauty brands"
              : "Track the status of your submitted offers"
            }
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Available RFQs</p>
              <p className="text-2xl">24</p>
            </div>
            <FileText className="w-8 h-8 text-blue-600" />
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Pending Offers</p>
              <p className="text-2xl">1</p>
            </div>
            <Clock className="w-8 h-8 text-orange-600" />
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Accepted</p>
              <p className="text-2xl">1</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Win Rate</p>
              <p className="text-2xl">45%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-purple-600" />
          </div>
        </Card>
      </div>

      {/* Filters and Search */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search RFQs by keyword, category, or brand..." 
            className="pl-10"
          />
        </div>
        <Button variant="outline">
          <Filter className="w-4 h-4 mr-2" />
          Filters
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="mb-6">
        <TabsList>
          <TabsTrigger value="open">Open RFQs ({mockOpenRFQs.length})</TabsTrigger>
          <TabsTrigger value="offers">My Offers ({mockMyOffers.length})</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Content */}
      {selectedTab === "open" && !selectedRFQ && (
        <div className="space-y-4">
          {mockOpenRFQs.map(rfq => (
            <Card key={rfq.id} className="p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <Avatar className="w-12 h-12">
                  <AvatarFallback className="bg-purple-100 text-purple-600">
                    {rfq.brandInitials}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="mb-1">{rfq.title}</h3>
                      <p className="text-sm text-muted-foreground">by {rfq.brand} • {rfq.posted}</p>
                    </div>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button onClick={() => setSelectedRFQ(rfq.id)}>
                          <Send className="w-4 h-4 mr-2" />
                          Submit Offer
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Submit Your Offer</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="p-4 bg-muted/50 rounded-lg">
                            <h4 className="mb-2">{rfq.title}</h4>
                            <p className="text-sm text-muted-foreground">{rfq.description}</p>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label>Your Price Quote</Label>
                              <Input placeholder="$0.00" />
                            </div>
                            <div className="space-y-2">
                              <Label>Lead Time</Label>
                              <Input placeholder="e.g., 8-10 weeks" />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label>Minimum Order Quantity</Label>
                              <Input placeholder="e.g., 5,000 units" />
                            </div>
                            <div className="space-y-2">
                              <Label>Sample Lead Time</Label>
                              <Input placeholder="e.g., 2 weeks" />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label>Your Capabilities & Message</Label>
                            <Textarea 
                              placeholder="Describe your relevant experience, certifications, and why you're the best fit for this project..."
                              rows={6}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label>Attach Documents (Optional)</Label>
                            <Input type="file" />
                            <p className="text-xs text-muted-foreground">
                              Upload certifications, capability statements, or portfolio samples
                            </p>
                          </div>

                          <div className="flex justify-end gap-2 pt-4">
                            <Button variant="outline">Save as Draft</Button>
                            <Button>Submit Offer</Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>

                  <p className="text-sm mb-4">{rfq.description}</p>

                  <div className="grid md:grid-cols-4 gap-4 mb-4 p-4 bg-muted/50 rounded-lg text-sm">
                    <div>
                      <p className="text-muted-foreground mb-1">Quantity</p>
                      <p>{rfq.quantity}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground mb-1">Budget</p>
                      <p>{rfq.budget}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground mb-1">Location</p>
                      <p className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {rfq.location}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground mb-1">Deadline</p>
                      <p className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {rfq.deadline}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">
                      <Package className="w-3 h-3 mr-1" />
                      {rfq.category}
                    </Badge>
                    {rfq.requirements.map((req, idx) => (
                      <Badge key={idx} variant="outline">{req}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {selectedTab === "offers" && (
        <div className="space-y-4">
          {mockMyOffers.map(offer => (
            <Card key={offer.id} className="p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <Avatar className="w-12 h-12">
                  <AvatarFallback className="bg-blue-100 text-blue-600">
                    {offer.brandInitials}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="mb-1">{offer.rfqTitle}</h3>
                      <p className="text-sm text-muted-foreground">
                        Submitted to {offer.brand} on {offer.submittedDate}
                      </p>
                    </div>
                    <Badge 
                      variant={
                        offer.status === "accepted" ? "default" : 
                        offer.status === "declined" ? "destructive" : 
                        "secondary"
                      }
                    >
                      {offer.status}
                    </Badge>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg text-sm">
                    <div>
                      <p className="text-muted-foreground mb-1">Your Quote</p>
                      <p>{offer.price}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground mb-1">Lead Time</p>
                      <p>{offer.leadTime}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground mb-1">Status</p>
                      <p className="capitalize">{offer.status}</p>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-4">
                    {offer.status === "pending" && (
                      <Button variant="outline" size="sm">
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Message Brand
                      </Button>
                    )}
                    {offer.status === "accepted" && (
                      <Button size="sm">
                        View Contract
                      </Button>
                    )}
                    <Button variant="ghost" size="sm">View Details</Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
