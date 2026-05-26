import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin } from "lucide-react";
import { Button } from "./ui/button";

const githubUrl = process.env.NEXT_PUBLIC_GITHUB_URL || 'https://github.com';
const linkedinUrl = process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://linkedin.com';

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logotransparente.png" alt="CodeStream Logo" width={140} height={36} />
          </Link>
          <p className="text-center text-sm leading-loose md:text-left">
            &copy; {new Date().getFullYear()} CodeStream. Todos los derechos reservados.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link href={githubUrl} target="_blank" aria-label="GitHub">
              <Github />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href={linkedinUrl} target="_blank" aria-label="LinkedIn">
              <Linkedin />
            </Link>
          </Button>
        </div>
      </div>
    </footer>
  );
}
