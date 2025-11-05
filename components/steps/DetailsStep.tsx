import React, { useState } from 'react';
import type { UserDetails } from '../../types';
import { GENDER_OPTIONS, EMPLOYMENT_OPTIONS } from '../../constants';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface DetailsStepProps {
  initialData: UserDetails;
  onSubmit: (details: UserDetails) => void;
}

const SelectInput = ({ label, value, onChange, options, name }: { label: string, value: string, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void, options: string[], name: string }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-stone-700">{label}</label>
        <select
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-stone-300 focus:outline-none focus:ring-rose-500 focus:border-rose-500 sm:text-sm rounded-md"
        >
            <option value="" disabled>Select an option</option>
            {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
    </div>
);

const TextInput = ({ label, value, onChange, name, placeholder }: { label: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, name: string, placeholder: string }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-stone-700">{label}</label>
        <input
            type="text"
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="mt-1 block w-full px-3 py-2 text-base border border-stone-300 focus:outline-none focus:ring-rose-500 focus:border-rose-500 sm:text-sm rounded-md"
        />
    </div>
);


export const DetailsStep: React.FC<DetailsStepProps> = ({ initialData, onSubmit }) => {
  const [details, setDetails] = useState(initialData);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      onSubmit(details);
    }
  };
  
  const isFormValid = details.name.trim() !== '' && details.gender !== '' && details.employment !== '';

  return (
    <Card className="max-w-xl mx-auto">
      <h2 className="text-2xl font-bold text-stone-800 mb-2">Tell Us About Yourself</h2>
      <p className="text-stone-600 mb-6">This helps our AI make the most accurate analysis.</p>
      <form onSubmit={handleSubmit} className="space-y-6">
        <TextInput label="Name" name="name" value={details.name} onChange={handleChange} placeholder="e.g., Jamila" />
        <SelectInput label="Gender" name="gender" value={details.gender} onChange={handleChange} options={GENDER_OPTIONS} />
        <SelectInput label="Employment" name="employment" value={details.employment} onChange={handleChange} options={EMPLOYMENT_OPTIONS} />
        <div className="flex justify-end pt-4">
          <Button type="submit" disabled={!isFormValid}>
            Next: Upload Photo
          </Button>
        </div>
      </form>
    </Card>
  );
};