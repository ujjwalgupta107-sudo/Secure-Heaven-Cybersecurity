import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shield, Lock, Key, History } from "lucide-react";

export const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 glow-text">
            Secure Your Messages
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Experience the power of cryptography with our modern encryption and
            decryption tools. Protect your data with industry-standard algorithms.
          </p>
          <Link to="/encrypt">
            <Button size="lg" className="gap-2 text-lg px-8 py-6">
              <Lock className="h-5 w-5" />
              Start Encrypting
            </Button>
          </Link>
        </div>
      </section>

      {/* What is Cryptography Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center glow-text">
            What is Cryptography?
          </h2>
          <Card className="p-8 cyber-border animate-slide-up">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Cryptography is the practice and study of techniques for secure
              communication in the presence of adversaries. It involves
              transforming information in a way that only authorized parties can
              access and understand it.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Modern cryptography uses mathematical algorithms to encrypt and
              decrypt data, ensuring confidentiality, integrity, and authenticity
              of information in our digital world.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From securing online transactions to protecting personal messages,
              cryptography is the foundation of digital security in today's
              interconnected world.
            </p>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold mb-12 text-center glow-text">
          Our Features
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-6 cyber-border hover:shadow-glow transition-all duration-300">
            <Shield className="h-12 w-12 text-primary mb-4" />
            <h3 className="text-2xl font-bold mb-3">Caesar Cipher</h3>
            <p className="text-muted-foreground">
              Classic substitution cipher that shifts letters by a fixed number.
              Perfect for learning encryption basics.
            </p>
          </Card>

          <Card className="p-6 cyber-border hover:shadow-glow transition-all duration-300">
            <Key className="h-12 w-12 text-primary mb-4" />
            <h3 className="text-2xl font-bold mb-3">AES Encryption</h3>
            <p className="text-muted-foreground">
              Advanced Encryption Standard - military-grade security for your
              sensitive data.
            </p>
          </Card>

          <Card className="p-6 cyber-border hover:shadow-glow transition-all duration-300">
            <History className="h-12 w-12 text-primary mb-4" />
            <h3 className="text-2xl font-bold mb-3">History Tracking</h3>
            <p className="text-muted-foreground">
              Keep track of all your encryption and decryption operations in one
              secure place.
            </p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="p-12 text-center cyber-border bg-gradient-to-br from-primary/10 to-secondary/10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 glow-text">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Create an account to save your encryption history and access advanced
            features.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/signup">
              <Button size="lg" className="gap-2">
                Sign Up Free
              </Button>
            </Link>
            <Link to="/encrypt">
              <Button size="lg" variant="outline" className="gap-2 cyber-border">
                Try Without Account
              </Button>
            </Link>
          </div>
        </Card>
      </section>
    </div>
  );
};
