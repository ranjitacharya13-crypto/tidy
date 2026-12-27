import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { api, getErrorMessage } from '../lib/api';
import type { Address } from '../types';
import { useToast } from '../context/ToastContext';
import { Button } from './ui';

const addressSchema = z.object({
  label: z.string().trim().min(1, 'Add a label').max(40),
  contactName: z.string().trim().min(2, 'Enter a contact name').max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s]{7,20}$/, 'Enter a valid phone number'),
  line1: z.string().trim().min(5, 'Enter the street address').max(160),
  line2: z.string().trim().max(160).optional(),
  city: z.string().trim().min(2, 'Enter a city').max(80),
  state: z.string().trim().min(2, 'Enter a state').max(80),
  pincode: z
    .string()
    .trim()
    .regex(/^[0-9]{5,6}$/, 'Enter a valid pincode'),
  isDefault: z.boolean().optional(),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  locationConfirmed: z.boolean().optional(),
});

type FormValues = z.infer<typeof addressSchema>;

export function AddressForm({
  address,
  onSaved,
  onCancel,
}: {
  address?: Address;
  onSaved: (address: Address) => void;
  onCancel?: () => void;
}) {
  const { push } = useToast();
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      label: address?.label ?? 'Home',
      contactName: address?.contactName ?? '',
      phone: address?.phone ?? '',
      line1: address?.line1 ?? '',
      line2: address?.line2 ?? '',
      city: address?.city ?? '',
      state: address?.state ?? '',
      pincode: address?.pincode ?? '',
      isDefault: address?.isDefault ?? false,
      latitude: address?.latitude,
      longitude: address?.longitude,
      locationConfirmed: address?.locationConfirmed ?? false,
    },
  });

  const onSubmit = async (values: FormValues) => {
    setServerError(null);
    try {
      const response = address
        ? await api.patch<{ address: Address }>(`/addresses/${address.id}`, values)
        : await api.post<{ address: Address }>('/addresses', values);
      push(address ? 'Address updated' : 'Address saved', 'success');
      onSaved(response.data.address);
    } catch (error) {
      setServerError(getErrorMessage(error));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label-base" htmlFor="label">
            Label
          </label>
          <input id="label" className="input-base" placeholder="Home, Work…" {...register('label')} />
          {errors.label && <p className="mt-1 text-xs text-rose-600">{errors.label.message}</p>}
        </div>
        <div>
          <label className="label-base" htmlFor="contactName">
            Contact name
          </label>
          <input id="contactName" className="input-base" {...register('contactName')} />
          {errors.contactName && (
            <p className="mt-1 text-xs text-rose-600">{errors.contactName.message}</p>
          )}
        </div>
        <div className="sm:col-span-2">
          <label className="label-base" htmlFor="line1">
            Flat, house or building
          </label>
          <input id="line1" className="input-base" {...register('line1')} />
          {errors.line1 && <p className="mt-1 text-xs text-rose-600">{errors.line1.message}</p>}
        </div>
        <div className="sm:col-span-2">
          <label className="label-base" htmlFor="line2">
            Area or landmark <span className="normal-case text-ink-900/35">(optional)</span>
          </label>
          <input id="line2" className="input-base" {...register('line2')} />
        </div>
        <div>
          <label className="label-base" htmlFor="city">
            City
          </label>
          <input id="city" className="input-base" {...register('city')} />
          {errors.city && <p className="mt-1 text-xs text-rose-600">{errors.city.message}</p>}
        </div>
        <div>
          <label className="label-base" htmlFor="state">
            State
          </label>
          <input id="state" className="input-base" {...register('state')} />
          {errors.state && <p className="mt-1 text-xs text-rose-600">{errors.state.message}</p>}
        </div>
        <div>
          <label className="label-base" htmlFor="pincode">
            Pincode
          </label>
          <input id="pincode" inputMode="numeric" className="input-base" {...register('pincode')} />
          {errors.pincode && <p className="mt-1 text-xs text-rose-600">{errors.pincode.message}</p>}
        </div>
        <div>
          <label className="label-base" htmlFor="phone">
            Phone
          </label>
          <input id="phone" inputMode="tel" className="input-base" {...register('phone')} />
          {errors.phone && <p className="mt-1 text-xs text-rose-600">{errors.phone.message}</p>}
        </div>
      </div>

      {/* Hidden fields for GPS coordinates */}
      <input type="hidden" {...register('latitude')} />
      <input type="hidden" {...register('longitude')} />
      <input type="hidden" {...register('locationConfirmed')} />

      <label className="flex items-center gap-2 text-sm text-ink-900/70">
        <input
          type="checkbox"
          className="h-4 w-4 rounded border-ink-900/20 text-brand-600 focus:ring-brand-500"
          {...register('isDefault')}
        />
        Make this my default address
      </label>

      {serverError && (
        <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
          {serverError}
        </p>
      )}

      <div className="flex flex-wrap gap-2 pt-1">
        <Button type="submit" loading={isSubmitting}>
          {address ? 'Save changes' : 'Save address'}
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
