import test from 'node:test';
import assert from 'node:assert/strict';
import { PRESENTATION_GROUP_INFO, PRESENTATION_SLIDES } from '../data/presentationSlides';
import {
  buildFullMcScriptText,
  clampSlideIndex,
  getSlideProgressPercent,
} from './presentationEngine';

test('clampSlideIndex and getSlideProgressPercent keep slide bounds accurate', () => {
  assert.equal(clampSlideIndex(-3, 10), 0);
  assert.equal(clampSlideIndex(4, 10), 4);
  assert.equal(clampSlideIndex(99, 10), 9);
  assert.equal(clampSlideIndex(0, 0), 0);

  assert.equal(getSlideProgressPercent(0, 10), 10);
  assert.equal(getSlideProgressPercent(4, 10), 50);
  assert.equal(getSlideProgressPercent(9, 10), 100);
});

test('PRESENTATION_GROUP_INFO contains Class 10A2, Dinh Tien Hoang High School, and all 5 members', () => {
  assert.equal(PRESENTATION_GROUP_INFO.className, 'Lớp 10A2');
  assert.equal(PRESENTATION_GROUP_INFO.schoolName, 'Trường THPT Đinh Tiên Hoàng');
  assert.deepEqual(PRESENTATION_GROUP_INFO.members, [
    'Lê Hoàng Gia Bảo',
    'Quỳnh Ngân',
    'Hồng Quân',
    'Tuyền',
    'Huỳnh Anh Tuấn',
  ]);
});

test('PRESENTATION_SLIDES has 10 slides with concise spoken-only mcLines and live quiz', () => {
  assert.equal(PRESENTATION_SLIDES.length, 10);

  for (let i = 0; i < PRESENTATION_SLIDES.length; i++) {
    const s = PRESENTATION_SLIDES[i];
    assert.equal(s.number, i + 1);
    assert.ok(s.title.length > 0);
    assert.ok(s.mcLines.length >= 2, `Slide ${s.number} must have spoken MC lines`);
    for (const line of s.mcLines) {
      assert.ok(line.trim().length > 20);
    }
  }

  const quizSlide = PRESENTATION_SLIDES.find((s) => s.layout === 'quiz');
  assert.ok(quizSlide);
  assert.equal(quizSlide.quizItems?.length, 3);
  for (const item of quizSlide.quizItems ?? []) {
    assert.ok(item.correctIndex >= 0 && item.correctIndex < item.options.length);
  }
});

test('buildFullMcScriptText outputs clean spoken lines with class, school, and members', () => {
  const transcript = buildFullMcScriptText(PRESENTATION_SLIDES);
  assert.ok(transcript.includes('Lớp 10A2'));
  assert.ok(transcript.includes('Trường THPT Đinh Tiên Hoàng'));
  assert.ok(transcript.includes('Lê Hoàng Gia Bảo'));
  assert.ok(transcript.includes('Huỳnh Anh Tuấn'));
  assert.ok(transcript.includes('Slide 1/10'));
  assert.ok(transcript.includes('Slide 10/10'));
});
