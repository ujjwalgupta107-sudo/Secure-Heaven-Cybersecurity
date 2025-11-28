import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Lock, Unlock, Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { encryptText, decryptText, EncryptionType } from "@/utils/crypto";

export const Encrypt = () => {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [encryptionType, setEncryptionType] = useState<EncryptionType>("caesar");
  const [operation, setOperation] = useState<"encrypt" | "decrypt">("encrypt");
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleProcess = async () => {
    if (!inputText.trim()) {
      toast({
        title: "Input Required",
        description: "Please enter some text to process.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    try {
      if (operation === "encrypt") {
        const result = await encryptText(inputText, encryptionType);
        setOutputText(result.encryptedText);
        toast({
          title: "Encryption Successful",
          description: `Text encrypted using ${encryptionType.toUpperCase()}`,
        });
      } else {
        const result = await decryptText(inputText, encryptionType);
        setOutputText(result);
        toast({
          title: "Decryption Successful",
          description: `Text decrypted using ${encryptionType.toUpperCase()}`,
        });
      }
    } catch (error) {
      toast({
        title: "Operation Failed",
        description: "An error occurred during processing.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopy = async () => {
    if (outputText) {
      await navigator.clipboard.writeText(outputText);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Output copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center glow-text">
          Encryption & Decryption Tool
        </h1>
        <p className="text-muted-foreground text-center mb-8">
          Secure your messages with Caesar Cipher or AES encryption
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Input Card */}
          <Card className="p-6 cyber-border">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Lock className="h-6 w-6 text-primary" />
              Input
            </h2>

            <div className="space-y-4">
              <div>
                <Label htmlFor="input-text" className="text-base mb-2 block">
                  Your Text
                </Label>
                <Textarea
                  id="input-text"
                  placeholder="Enter text to encrypt or decrypt..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="min-h-[200px] cyber-border"
                />
              </div>

              <div>
                <Label className="text-base mb-3 block">Encryption Type</Label>
                <RadioGroup
                  value={encryptionType}
                  onValueChange={(value) =>
                    setEncryptionType(value as EncryptionType)
                  }
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <RadioGroupItem value="caesar" id="caesar" />
                    <Label htmlFor="caesar" className="cursor-pointer">
                      Caesar Cipher (Simple)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="aes" id="aes" />
                    <Label htmlFor="aes" className="cursor-pointer">
                      AES (Advanced)
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label className="text-base mb-3 block">Operation</Label>
                <RadioGroup
                  value={operation}
                  onValueChange={(value) =>
                    setOperation(value as "encrypt" | "decrypt")
                  }
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <RadioGroupItem value="encrypt" id="encrypt" />
                    <Label htmlFor="encrypt" className="cursor-pointer">
                      Encrypt
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="decrypt" id="decrypt" />
                    <Label htmlFor="decrypt" className="cursor-pointer">
                      Decrypt
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <Button
                onClick={handleProcess}
                disabled={isProcessing}
                className="w-full gap-2"
                size="lg"
              >
                {operation === "encrypt" ? (
                  <>
                    <Lock className="h-5 w-5" />
                    {isProcessing ? "Encrypting..." : "Encrypt"}
                  </>
                ) : (
                  <>
                    <Unlock className="h-5 w-5" />
                    {isProcessing ? "Decrypting..." : "Decrypt"}
                  </>
                )}
              </Button>
            </div>
          </Card>

          {/* Output Card */}
          <Card className="p-6 cyber-border">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Unlock className="h-6 w-6 text-primary" />
                Output
              </h2>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopy}
                disabled={!outputText}
                className="gap-2"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy
                  </>
                )}
              </Button>
            </div>

            <div className="min-h-[200px] p-4 rounded-lg bg-muted border border-border">
              {outputText ? (
                <p className="text-foreground break-words whitespace-pre-wrap">
                  {outputText}
                </p>
              ) : (
                <p className="text-muted-foreground italic">
                  Your encrypted or decrypted text will appear here...
                </p>
              )}
            </div>

            <div className="mt-4 p-4 rounded-lg bg-primary/10 border border-primary/20">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Note:</strong> These are
                placeholder implementations. Caesar Cipher uses a simple shift,
                and AES is simulated. Real implementations will be integrated with
                your Firebase setup.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
