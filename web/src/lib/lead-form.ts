import {
  emptyLeadInput,
  isLeadProfileId,
  leadFieldIds,
  profileFields,
  validateLead,
  type LeadFieldId,
  type LeadInput,
  type LeadRecord,
} from './lead-profile';
import { suggestCities, type CitySuggestion } from './cities';

function formControl(form: HTMLFormElement, name: string) {
  const control = form.elements.namedItem(name);
  if (control instanceof HTMLInputElement || control instanceof HTMLSelectElement || control instanceof HTMLTextAreaElement) {
    return control;
  }
  return null;
}

function readValue(form: HTMLFormElement, name: string) {
  return formControl(form, name)?.value.trim() ?? '';
}

export function readLeadInput(form: HTMLFormElement): LeadInput {
  const input = emptyLeadInput();
  (Object.keys(input) as (keyof LeadInput)[]).forEach((key) => {
    input[key] = readValue(form, key);
  });
  return input;
}

function setFilled(control: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) {
  const field = control.closest('.about-form-field, .project-deeper-field');
  field?.classList.toggle('is-filled', control.value.trim().length > 0);
}

function setFieldEnabled(field: HTMLElement, enabled: boolean) {
  field.hidden = !enabled;
  field.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea').forEach((control) => {
    if (control instanceof HTMLInputElement && control.type === 'hidden') {
      control.disabled = !enabled;
      return;
    }

    control.disabled = !enabled;
    control.required = enabled;
    if (!enabled) {
      control.setCustomValidity('');
    }
  });
}

function selectedNote(form: HTMLFormElement) {
  const sector = formControl(form, 'sector');
  const note = form.querySelector<HTMLElement>('[data-lead-sector-note]');
  if (!note || !(sector instanceof HTMLSelectElement)) return;

  const text = sector.selectedOptions[0]?.dataset.note?.trim() ?? '';
  const visible = !sector.disabled && text.length > 0;
  note.hidden = !visible;
  note.textContent = visible ? text : '';
}

export function syncLeadFields(form: HTMLFormElement) {
  const profile = readValue(form, 'profile');
  const needed = new Set(isLeadProfileId(profile) ? profileFields[profile] : []);
  const role = readValue(form, 'role');
  const origin = readValue(form, 'origin');

  form.querySelectorAll<HTMLElement>('[data-lead-field]').forEach((field) => {
    const name = field.dataset.leadField ?? '';
    let enabled = false;

    if (name === 'profile') enabled = true;
    else if (name === 'profileOther') enabled = profile === 'other';
    else if (name === 'roleOther') enabled = needed.has('role') && role === 'other';
    else if (name === 'originSocial') enabled = needed.has('origin') && origin === 'social';
    else if (name === 'originOther') enabled = needed.has('origin') && origin === 'other';
    else enabled = (leadFieldIds as readonly string[]).includes(name) && needed.has(name as LeadFieldId);

    setFieldEnabled(field, enabled);
  });

  form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea').forEach((control) => {
    if (control instanceof HTMLInputElement && control.type === 'hidden') return;
    setFilled(control);
  });
  selectedNote(form);
}

function markInvalid(form: HTMLFormElement, fieldName: string) {
  const control = formControl(form, fieldName);
  if (!control) {
    form.reportValidity();
    return;
  }

  const message = control.dataset.leadInvalid;
  if (message && control.value.trim()) {
    control.setCustomValidity(message);
  }

  control.reportValidity();
}

export function leadFromForm(form: HTMLFormElement): LeadRecord | null {
  syncLeadFields(form);
  form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea').forEach((control) => {
    control.setCustomValidity('');
  });

  const result = validateLead(readLeadInput(form));
  if (result.ok) return result.lead;

  markInvalid(form, result.field);
  return null;
}

/** Whatever is typed is the city; picking a suggestion also fills the country. */
function setPlace(form: HTMLFormElement, city: string, country: string) {
  const cityControl = formControl(form, 'city');
  const countryControl = formControl(form, 'country');
  if (cityControl) cityControl.value = city;
  if (countryControl) countryControl.value = country;
}

function initPlaceField(form: HTMLFormElement) {
  const input = form.querySelector<HTMLInputElement>('[data-lead-place-input]');
  const list = form.querySelector<HTMLUListElement>('[data-lead-place-list]');
  if (!input || !list) return () => {};

  const hideList = () => {
    list.hidden = true;
    list.replaceChildren();
    input.setAttribute('aria-expanded', 'false');
  };

  const positionList = () => {
    const rect = input.getBoundingClientRect();
    list.style.position = 'fixed';
    list.style.top = `${rect.bottom + 4}px`;
    list.style.left = `${rect.left}px`;
    list.style.width = `${rect.width}px`;
  };

  const choose = (hit: CitySuggestion) => {
    setPlace(form, hit.city, hit.country);
    input.value = hit.label;
    input.setCustomValidity('');
    setFilled(input);
    hideList();
  };

  const showSuggestions = () => {
    const hits = suggestCities(input.value, document.documentElement.lang || 'en');
    if (hits.length === 0) {
      hideList();
      return;
    }

    list.replaceChildren(
      ...hits.map((hit) => {
        const item = document.createElement('li');
        const option = document.createElement('button');
        option.type = 'button';
        option.className = 'lead-place-option';
        option.textContent = hit.label;
        option.addEventListener('mousedown', (event) => {
          event.preventDefault();
          choose(hit);
        });
        item.append(option);
        return item;
      }),
    );
    positionList();
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  };

  const onInput = () => {
    setPlace(form, input.value.trim(), '');
    setFilled(input);
    showSuggestions();
  };

  const onFocus = () => showSuggestions();
  const onBlur = () => window.setTimeout(hideList, 120);
  const onKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') hideList();
  };
  const onScroll = () => {
    if (!list.hidden) positionList();
  };

  input.addEventListener('input', onInput);
  input.addEventListener('focus', onFocus);
  input.addEventListener('blur', onBlur);
  input.addEventListener('keydown', onKeydown);
  window.addEventListener('scroll', onScroll, true);
  window.addEventListener('resize', onScroll);

  return () => {
    input.removeEventListener('input', onInput);
    input.removeEventListener('focus', onFocus);
    input.removeEventListener('blur', onBlur);
    input.removeEventListener('keydown', onKeydown);
    window.removeEventListener('scroll', onScroll, true);
    window.removeEventListener('resize', onScroll);
  };
}

export function initLeadForm(form: HTMLFormElement) {
  const onChange = (event: Event) => {
    const target = event.target;
    if (
      target instanceof HTMLInputElement ||
      target instanceof HTMLSelectElement ||
      target instanceof HTMLTextAreaElement
    ) {
      target.setCustomValidity('');
      setFilled(target);
    }
    syncLeadFields(form);
  };

  form.addEventListener('input', onChange);
  form.addEventListener('change', onChange);
  syncLeadFields(form);
  const cleanupPlace = initPlaceField(form);

  return () => {
    form.removeEventListener('input', onChange);
    form.removeEventListener('change', onChange);
    cleanupPlace();
  };
}

export function restoreLeadForm(form: HTMLFormElement, stored: Partial<LeadRecord>) {
  (Object.keys(emptyLeadInput()) as (keyof LeadInput)[]).forEach((key) => {
    const value = stored[key];
    const control = formControl(form, key);
    if (control && typeof value === 'string') {
      control.value = value;
    }
  });

  const place = form.querySelector<HTMLInputElement>('[data-lead-place-input]');
  if (place && stored.city) {
    place.value = stored.country ? `${stored.city}, ${stored.country}` : stored.city;
  }

  syncLeadFields(form);
}
