type Props = { alt: string; width: number; height: number; lazy?: boolean }

// 라이트·다크 로고를 둘 다 넣고 CSS(fo-base.css)로 하나만 보여 줘요. Firefox도 동작해요.
export function BrandLogo({ alt, width, height, lazy }: Props) {
  const loading = lazy ? ({ loading: 'lazy', decoding: 'async' } as const) : {}
  return (
    <>
      <img className="fo-logo-light" src="/assets/focuson-logo.webp" alt={alt} width={width} height={height} {...loading} />
      <img className="fo-logo-dark" src="/assets/focuson-logo-dark.webp" alt="" aria-hidden="true" width={width} height={height} {...loading} />
    </>
  )
}
