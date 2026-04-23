import { useTranslations } from "next-intl"

export default function header(){
  const t = useTranslations('header');
  
  return (
    <h1>{t('header')}</h1>
  )
};