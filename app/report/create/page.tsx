'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { Expense, Split } from '@/types/types';
import { FormProvider, useForm } from 'react-hook-form';
import { useCreateReportMutation } from '@/hooks/use-create-report-mutation';
import { ReportForm } from '@/ui/components/ReportForm';
import { Loader } from '@/ui/atoms/Loader';
import { getHomeLink } from '@/utils/get-home-link';

export interface ReportFormData {
  name: string;
  grossRoyalties: string;
  isThereBookingFee: boolean;
  split: Split;
  gigIds: Array<string>;
  isLocked: boolean;
}

const REPORT_FORM_DEFAULTS: ReportFormData = {
  name: '',
  grossRoyalties: '',
  isThereBookingFee: false,
  split: 'deal',
  gigIds: [],
  isLocked: false,
};

export default function CreateReport() {
  const [expenses, setExpenses] = useState<Array<Expense>>([]);

  const { push } = useRouter();
  const homeLink = getHomeLink(useSearchParams());

  const methods = useForm<ReportFormData>({
    defaultValues: REPORT_FORM_DEFAULTS,
  });

  const { mutate: createReport, isPending } = useCreateReportMutation({
    onSuccess: () => {
      push(homeLink);
      methods.reset();
      setExpenses([]);
    },
  });

  return (
    <Suspense fallback={<Loader />}>
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit((data) => createReport({ ...data, expenses }))}
          className="flex flex-col gap-4"
        >
          <ReportForm
            expenses={expenses}
            setExpenses={setExpenses}
            isSubmitLoading={isPending}
            backLink={homeLink}
          />
        </form>
      </FormProvider>
    </Suspense>
  );
}
