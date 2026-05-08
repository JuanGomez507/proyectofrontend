export const INDICES = {
  us: [
    { sym: '^DJI',  name: 'Dow Jones',   val: '39,127.14', chg: '+125.32', pct: '+0.32%', up: true,  max: '39,245.67', min: '38,956.32', vol: '342M', desc: 'El Dow Jones Industrial Average (DJIA) rastrea el desempeño de 30 grandes empresas estadounidenses que cotizan en NYSE y NASDAQ.', companies: 30, open: '9:30 AM ET', close: '4:00 PM ET', founded: 1896 },
    { sym: '^IXIC', name: 'NASDAQ',       val: '16,274.94', chg: '-45.67',  pct: '-0.28%', up: false, max: '16,345.21', min: '16,189.45', vol: '4.2B', desc: 'El NASDAQ Composite incluye más de 3.000 acciones listadas en la bolsa electrónica NASDAQ, con fuerte presencia tecnológica.', companies: 3000, open: '9:30 AM ET', close: '4:00 PM ET', founded: 1971 },
    { sym: '^GSPC', name: 'S&P 500',      val: '5,088.80',  chg: '+18.45',  pct: '+0.36%', up: true,  max: '5,102.34',  min: '5,067.89',  vol: '2.8B', desc: 'El S&P 500 mide el rendimiento de 500 grandes empresas listadas en bolsas de EE.UU., representando el 80% del mercado.', companies: 500, open: '9:30 AM ET', close: '4:00 PM ET', founded: 1957 },
  ],
  eu: [
    { sym: '^GDAXI', name: 'DAX',      val: '17,689.71', chg: '+89.45',  pct: '+0.51%', up: true,  max: '17,745.20', min: '17,598.10', vol: '120M', desc: 'El DAX es el índice bursátil más importante de Alemania, compuesto por las 40 empresas alemanas de mayor capitalización.', companies: 40, open: '9:00 AM CET', close: '5:30 PM CET', founded: 1988 },
    { sym: '^FTSE',  name: 'FTSE 100', val: '7,745.83',  chg: '-24.31',  pct: '-0.31%', up: false, max: '7,780.00',  min: '7,720.00',  vol: '890M', desc: 'El FTSE 100 representa las 100 compañías de mayor capitalización listadas en la Bolsa de Valores de Londres.', companies: 100, open: '8:00 AM GMT', close: '4:30 PM GMT', founded: 1984 },
    { sym: '^FCHI',  name: 'CAC 40',   val: '8,025.40',  chg: '+32.10',  pct: '+0.40%', up: true,  max: '8,060.00',  min: '7,995.00',  vol: '74M',  desc: 'El CAC 40 es el índice de referencia de la Bolsa de París, compuesto por las 40 principales empresas francesas.', companies: 40, open: '9:00 AM CET', close: '5:30 PM CET', founded: 1987 },
  ],
  as: [
    { sym: '^N225', name: 'Nikkei 225', val: '38,456.78', chg: '+234.56', pct: '+0.61%', up: true,  max: '38,520.00', min: '38,190.00', vol: '1.2B', desc: 'El Nikkei 225 es el índice bursátil más conocido de Japón, siguiendo a 225 empresas de la Bolsa de Tokio.', companies: 225, open: '9:00 AM JST', close: '3:30 PM JST', founded: 1950 },
    { sym: '^HSI',  name: 'Hang Seng', val: '16,385.87', chg: '-121.54', pct: '-0.73%', up: false, max: '16,520.00', min: '16,310.00', vol: '660M', desc: 'El Hang Seng Index refleja el rendimiento de las empresas de mayor capitalización de la Bolsa de Hong Kong.', companies: 80, open: '9:30 AM HKT', close: '4:00 PM HKT', founded: 1969 },
    { sym: '^KS11', name: 'KOSPI',      val: '2,648.30',  chg: '+11.20',  pct: '+0.42%', up: true,  max: '2,660.00',  min: '2,635.00',  vol: '430M', desc: 'El KOSPI es el índice compuesto de la Bolsa de Valores de Corea del Sur, incluyendo todas las acciones ordinarias.', companies: 900, open: '9:00 AM KST', close: '3:30 PM KST', founded: 1980 },
  ],
}

export const CHART_DATA = [
  { time: '9:00',  value: 5069 },
  { time: '9:30',  value: 5063 },
  { time: '10:00', value: 5061 },
  { time: '10:30', value: 5065 },
  { time: '11:00', value: 5070 },
  { time: '11:30', value: 5068 },
  { time: '12:00', value: 5072 },
  { time: '12:30', value: 5075 },
  { time: '13:00', value: 5078 },
  { time: '13:30', value: 5080 },
  { time: '14:00', value: 5083 },
  { time: '14:30', value: 5082 },
  { time: '15:00', value: 5085 },
  { time: '15:30', value: 5087 },
  { time: '16:00', value: 5089 },
]

export const NEWS = [
  { title: 'Mercados estadounidenses cierran al alza tras datos de empleo', body: 'Wall Street cerró con ganancias significativas después de conocerse cifras positivas del mercado laboral.', time: 'Hace 2 horas' },
  { title: 'Bancos centrales europeos mantienen tasas de interés', body: 'El BCE decidió mantener sin cambios su política monetaria en medio de la recuperación económica.', time: 'Hace 4 horas' },
  { title: 'Mercados asiáticos muestran resultados mixtos', body: 'Tokio avanzó mientras Hong Kong retrocedió en una jornada de alta volatilidad regional.', time: 'Hace 6 horas' },
  { title: 'Sector tecnológico lidera las ganancias en NASDAQ', body: 'Acciones de empresas tecnológicas impulsaron el índice a nuevos máximos históricos.', time: 'Hace 8 horas' },
]
