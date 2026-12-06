import CutWord from "@/components/brand/CutWord";
import type { CutHeadlineProps } from "@/types/content";

/**
 * Açılış başlıklarının cümle düzeni (copy: "each sentence of the headline
 * starts on its own line"). `cutWord` başlıktaki son geçtiği yerde Flare
 * kesime alınır; boşsa ya da başlıkta geçmiyorsa kesim yok. Kesimden hemen
 * önce bölünmez boşluk varsa önceki kelime kesimle aynı satırda kalır. Başlık etiketi
 * ve ölçüsü kullanan yerden gelir.
 */
export default function CutHeadline({ headlineSentences, cutWord, className }: CutHeadlineProps) {
  const cutIndex = cutWord ? headlineSentences.findLastIndex((sentence) => sentence.includes(cutWord)) : -1;

  return (
    <h1 className={className}>
      {headlineSentences.map((sentence, i) => {
        if (i !== cutIndex) {
          return (
            <span key={sentence} className="block text-balance">
              {sentence}
            </span>
          );
        }
        const at = sentence.lastIndexOf(cutWord);
        // Kesimden önce bölünmez boşluk varsa (ör. "gets\u00A0expensive")
        // önceki kelime kesimle aynı satırda kalır: kesim inline-block olduğu
        // için tarayıcı bölünmez boşluğa rağmen araya satır kırabiliyor.
        const glued = sentence.slice(0, at).match(/^([\s\S]*?)(\S+)\u00A0$/);
        return (
          <span key={sentence} className="block text-balance">
            {glued ? (
              <>
                {glued[1]}
                <span className="whitespace-nowrap">
                  {glued[2]}
                  {"\u00A0"}
                  <CutWord>{cutWord}</CutWord>
                </span>
              </>
            ) : (
              <>
                {sentence.slice(0, at)}
                <CutWord>{cutWord}</CutWord>
              </>
            )}
            {sentence.slice(at + cutWord.length)}
          </span>
        );
      })}
    </h1>
  );
}
