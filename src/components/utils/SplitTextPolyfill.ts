export class SplitText {
  public chars: HTMLElement[] = [];
  public words: HTMLElement[] = [];
  public lines: HTMLElement[] = [];
  private targets: HTMLElement[] = [];
  private originals: Map<HTMLElement, string> = new Map();

  constructor(target: string | string[] | HTMLElement | HTMLElement[], options: { type?: string; linesClass?: string } = {}) {
    const nodes: HTMLElement[] = [];
    if (typeof target === "string") {
      document.querySelectorAll<HTMLElement>(target).forEach((n) => nodes.push(n));
    } else if (Array.isArray(target)) {
      target.forEach((t) => {
        if (typeof t === "string") document.querySelectorAll<HTMLElement>(t).forEach((n) => nodes.push(n));
        else nodes.push(t);
      });
    } else if (target instanceof HTMLElement) nodes.push(target);

    this.targets = nodes;

    nodes.forEach((el) => {
      this.originals.set(el, el.innerHTML);
      // We'll split words and chars; lines are treated as block wrappers (no reliable line measuring here)
      const text = el.textContent || "";
      const words = text.split(/(\s+)/).filter((w) => w.length > 0);
      const frag = document.createDocumentFragment();
      const lineWrapper = document.createElement("span");
      lineWrapper.className = options.linesClass || "split-line";

      words.forEach((w) => {
        if (/^\s+$/.test(w)) {
          const space = document.createTextNode(w);
          frag.appendChild(space);
          return;
        }
        const wordSpan = document.createElement("span");
        wordSpan.className = "split-word";
        const chars = Array.from(w).map((c) => {
          const ch = document.createElement("span");
          ch.className = "split-char";
          ch.textContent = c;
          return ch;
        });
        chars.forEach((c) => wordSpan.appendChild(c));
        // add a trailing non-breaking space to preserve spacing
        const nbsp = document.createTextNode("\u00A0");
        wordSpan.appendChild(nbsp);
        frag.appendChild(wordSpan);

        // collect references
        this.words.push(wordSpan);
        this.chars.push(...(chars as HTMLElement[]));
      });

      lineWrapper.appendChild(frag);
      // replace content
      el.innerHTML = "";
      el.appendChild(lineWrapper);
      this.lines.push(lineWrapper);
    });
  }

  revert() {
    this.targets.forEach((el) => {
      const original = this.originals.get(el);
      if (original !== undefined) el.innerHTML = original;
    });
    this.chars = [];
    this.words = [];
    this.lines = [];
  }
}

export default SplitText;
