import { describe, expect, it } from 'vitest';
import { courses, filterCourses, courseQuote } from '@/lib/courses';
describe('Reglas del catálogo MEDUCC', () => {
 it('mantiene los once cursos con sus horas solicitadas', () => {
  expect(courses.map(c => [c.id, c.hours])).toEqual([['loto',16],['confinados',16],['caliente',16],['altura',16],['supervisores',26],['mina',32],['calderas',20],['auxilios',16],['equipo',28],['excel',22],['ingles',40]]);
 });
 it.each([['Todos',11],['Seguridad',6],['Liderazgo',2],['Salud',1],['Competencias',2]])('filtra %s con %s cursos', (category, count) => { expect(filterCourses(String(category))).toHaveLength(Number(count)); });
 it('cotiza cada curso por WhatsApp con nombre y duración exactos', () => {
  for (const course of courses) { const url = new URL(courseQuote(course)); expect(url.pathname).toBe('/56926318579'); expect(url.searchParams.get('text')).toBe(`Hola, quiero cotizar el curso "${course.name}" (${course.hours} horas).`); }
 });
 it('muestra todos los cursos para categorías desconocidas', () => { expect(filterCourses('desconocida')).toHaveLength(11); });
});
