import { splitBrands } from "@/src/shared/ui/typography/brands";

export interface BrandTextProps {
  text: string;
}

export function BrandText({ text }: BrandTextProps) {
  return (
    <>
      {splitBrands(text).map((segment) =>
        segment.brand ? (
          <span key={segment.brand.id} className="marque">
            {segment.text}
          </span>
        ) : (
          segment.text
        ),
      )}
    </>
  );
}
