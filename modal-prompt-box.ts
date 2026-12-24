// The badge popup experiment's prompt_box arm: a prompt box and Start building in place of Go to Base44.
import { NEW_BRAND_SYMBOL_PNG_SRC } from './brand-symbol';

const PROMPT_MAX_LENGTH = 2000;

export const PROMPT_BOX_CSS = `
  .image { aspect-ratio: 512 / 200; min-height: 0; } /* shorter cover so the longer body fits without scrolling */
  .content.prompt-content { gap: 20px; }
  .eyebrow {
    display: inline-flex;
    align-items: center;
    align-self: center;
    gap: 6px;
    margin: 0 0 6px;
    color: var(--text-secondary);
    font: 460 13px/16px var(--font-body);
  }
  .eyebrow img { width: 16px; height: 16px; }
  .prompt-form { display: flex; flex-direction: column; gap: 12px; }
  .visually-hidden { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .prompt-input {
    display: block;
    width: 100%;
    min-height: 88px;
    padding: 10px 12px;
    border: 1px solid var(--border-strong);
    border-radius: 6px;
    background: var(--surface);
    color: var(--text);
    font: 400 14px/20px var(--font-body);
    resize: none;
    transition: border-color 120ms;
  }
  .prompt-input::placeholder { color: var(--text-secondary); opacity: 1; }
  .prompt-input:focus { outline: none; border-color: var(--border-strong-focus); box-shadow: 0 0 0 3px var(--focus-ring); }
  @media (hover: hover) { .prompt-input:hover { border-color: var(--border-strong-focus); } }
  @media (max-width: 639px) { .prompt-input { font-size: 16px; line-height: 22px; } } /* under 16px, iOS zooms in on focus */
  .btn-block { width: 100%; }
  .text-link {
    align-self: center;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 4px;
    border: none;
    border-radius: 4px;
    background: transparent;
    color: var(--text);
    font: 460 14px/18px var(--font-body);
    text-decoration: underline;
    text-underline-offset: 2px;
    cursor: pointer;
  }
  .text-link:focus-visible { outline: none; box-shadow: 0 0 0 3px var(--focus-ring); }
  .text-link[aria-busy="true"] { pointer-events: none; text-decoration: none; }
`;

export function promptBoxContentMarkup(allowClone: boolean): string {
  return `
    <div class="content prompt-content">
      <div class="message" id="base44-modal-description">
        <p class="eyebrow"><img src="${NEW_BRAND_SYMBOL_PNG_SRC}" alt="" />Base44 · Vibe code anything</p>
        <p class="heading">Build your own app in minutes</p>
        <p class="description">This site was made with Base44. Yours starts with one sentence. No design or coding skills needed.</p>
      </div>
      <form class="prompt-form" id="modal-prompt-form" novalidate>
        <label class="visually-hidden" for="modal-prompt-input">Describe your app</label>
        <textarea class="prompt-input" id="modal-prompt-input" data-testid="badge-modal-prompt-input" rows="3"
          maxlength="${PROMPT_MAX_LENGTH}" placeholder="Describe the app you want to build…"></textarea>
        <button type="submit" class="btn btn-primary btn-block" id="modal-start-building" data-testid="badge-modal-start-building">Start building</button>
        ${allowClone ? '<button type="button" class="text-link" id="modal-clone-app" data-testid="badge-modal-clone-app">Clone this app</button>' : ''}
      </form>
    </div>
  `;
}

/** Wires the form; `onStart` gets the trimmed prompt. Enter submits, Shift+Enter adds a line, as on the Base44 home page. */
export function wirePromptForm(root: ShadowRoot, onStart: (prompt: string) => void) {
  const form = root.getElementById('modal-prompt-form') as HTMLFormElement;
  const input = root.getElementById('modal-prompt-input') as HTMLTextAreaElement;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    onStart(input.value.trim());
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      form.requestSubmit();
    }
  });
}
