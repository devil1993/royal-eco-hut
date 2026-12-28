// Unconfirmed facts stay in the content files as TODO(client). These helpers keep them off the page.
export const isConfirmed = (value?: string | null) => Boolean(value?.trim()) && !value!.includes('TODO(client)');

export const confirmedOr = (value: string | null | undefined, fallback: string) => (isConfirmed(value) ? value! : fallback);
