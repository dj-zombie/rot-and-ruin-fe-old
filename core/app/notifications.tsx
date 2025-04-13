import { Toaster } from 'react-hot-toast';

export const Notifications = () => {
  return (
    <Toaster
      containerClassName="px-4 2xl:container sm:px-10 lg:px-12 2xl:mx-auto 2xl:px-0"
      position="top-right"
      toastOptions={{
        className:
          '!text-white !rounded !border !border-gray-200 !bg-black/95 !shadow-lg !py-4 !px-6 !text-base [&>svg]:!shrink-0',
      }}
    />
  );
};
