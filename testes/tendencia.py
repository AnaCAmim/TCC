"""Regra da tendência 2019–2024 refeita em Python, sem usar o JavaScript do painel (conferência de C.tendencia em web/js/calculo.js).
a = casos em 2019, b = casos em 2024. a + b < 20: poucos casos. Senão, variação = (b − a) ÷ a, em fração exata:
+20% ou mais = aumentou; −20% ou menos = diminuiu; entre os dois = estável; sem casos em 2019 = aumentou."""
from fractions import Fraction

TEXTO = {"poucos": "Poucos casos para indicar tendência", "aumentou": "aumentou", "diminuiu": "diminuiu", "estável": "estável"}
ICONE = {"poucos": "", "aumentou": "↑", "diminuiu": "↓", "estável": "→"}


def variacao(a, b):
    return Fraction(b - a, a) if a else None


def tendencia(a, b):
    if a + b < 20:
        return "poucos"
    v = variacao(a, b)
    if v is None or v >= Fraction(1, 5):
        return "aumentou"
    return "diminuiu" if v <= Fraction(-1, 5) else "estável"
