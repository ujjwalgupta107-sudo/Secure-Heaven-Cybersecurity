import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { History as HistoryIcon, Lock, Unlock, Copy } from "lucide-react";
import { loadUserHistory, HistoryItem } from "@/utils/crypto";
import { useToast } from "@/hooks/use-toast";

export const History = () => {
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    setIsLoading(true);
    try {
      // Placeholder userId - will be replaced with actual Firebase user
      const items = await loadUserHistory("placeholder-user-id");
      setHistoryItems(items);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load history",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Text copied to clipboard",
    });
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-muted-foreground">Loading history...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 glow-text flex items-center justify-center gap-3">
            <HistoryIcon className="h-10 w-10 text-primary" />
            Encryption History
          </h1>
          <p className="text-muted-foreground">
            View all your previous encryption and decryption operations
          </p>
        </div>

        {historyItems.length === 0 ? (
          <Card className="p-12 text-center cyber-border">
            <HistoryIcon className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h2 className="text-2xl font-bold mb-2">No History Yet</h2>
            <p className="text-muted-foreground mb-6">
              Your encryption and decryption operations will appear here
            </p>
            <Button onClick={() => (window.location.href = "/encrypt")}>
              Start Encrypting
            </Button>
          </Card>
        ) : (
          <div className="space-y-4">
            {historyItems.map((item) => (
              <Card
                key={item.id}
                className="p-6 cyber-border hover:shadow-glow transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {item.operation === "encrypt" ? (
                      <Lock className="h-6 w-6 text-primary" />
                    ) : (
                      <Unlock className="h-6 w-6 text-secondary" />
                    )}
                    <div>
                      <h3 className="text-xl font-bold capitalize">
                        {item.operation}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {new Date(item.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline" className="uppercase">
                    {item.type}
                  </Badge>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-semibold text-muted-foreground">
                        Input
                      </h4>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopy(item.input)}
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                    <div className="p-3 rounded bg-muted/50 border border-border">
                      <p className="text-sm break-words">{item.input}</p>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-semibold text-muted-foreground">
                        Output
                      </h4>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopy(item.output)}
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                    <div className="p-3 rounded bg-muted/50 border border-border">
                      <p className="text-sm break-words">{item.output}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        <div className="mt-8 p-4 rounded-lg bg-primary/10 border border-primary/20">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Developer Note:</strong> This
            history is currently showing mock data. Integrate with Firebase
            Firestore to load real user history based on authentication.
          </p>
        </div>
      </div>
    </div>
  );
};
