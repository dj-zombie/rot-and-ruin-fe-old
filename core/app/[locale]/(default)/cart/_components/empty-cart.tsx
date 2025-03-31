import { useTranslations } from 'next-intl';

export const EmptyCart = () => {
  const t = useTranslations('Cart');

  return (
    <div className="flex h-full flex-col">
      <h1 className="pb-6 text-4xl lg:pb-10 lg:text-5xl gothic-title text-center">{t('heading')}</h1>
      <div className="flex grow flex-col items-center justify-center gap-6 border-t border-t-gray-200 py-20">
        <h2 className="text-xl lg:text-3xl gothic-title">{t('empty')}</h2>
        <p className="text-center">{t('emptyDetails')}</p>
      </div>
    </div>
  );
};
