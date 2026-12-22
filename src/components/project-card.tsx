import {
  Card,
  CardHeader,
  CardDescription,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";

interface Props {
  title: string;
  subtitle?: string;
  description: string;
  tags: readonly string[];
  link?: string;
}

export function ProjectCard({ title, subtitle, description, tags, link }: Props) {
  const bullets = description
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

  return (
    <Card className="flex flex-col overflow-hidden border border-muted p-3">
      <CardHeader className="">
        <div className="space-y-1">
          <CardTitle className="text-base">
            {link ? (
              <a
                href={link}
                target="_blank"
                className="inline-flex items-center gap-1 hover:underline"
              >
                {title}{" "}
                <span className="size-1 rounded-full bg-green-500"></span>
              </a>
            ) : (
              title
            )}
          </CardTitle>
          {subtitle ? (
            <p className="font-mono text-xs text-muted-foreground print:text-[10px]">
              {subtitle}
            </p>
          ) : null}
          <div className="hidden font-mono text-xs underline print:visible">
            {link?.replace("https://", "").replace("www.", "").replace("/", "")}
          </div>
          {bullets.length > 1 ? (
            <ul className="list-disc list-inside text-pretty font-mono text-xs text-muted-foreground print:text-[10px]">
              {bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            <CardDescription className="font-mono text-xs print:text-[10px]">
              {description}
            </CardDescription>
          )}
        </div>
      </CardHeader>
      <div className="mt-auto flex">
        <div className="mt-2 flex flex-wrap gap-1">
          {tags.map((tag) => (
            <Badge
              className="px-1 py-0 text-[10px] print:px-1 print:py-0.5 print:text-[8px] print:leading-tight"
              variant="secondary"
              key={tag}
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
}
