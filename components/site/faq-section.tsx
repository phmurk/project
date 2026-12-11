"use client";

import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

const faqItems = [
  {
    question: "1. Как выбрать подходящий санаторий?",
    answer:
      "На сайте доступен инструмент подбора курорта: необходимо ответить на несколько вопросов о профиле заболевания, предпочтениях по региону и условиям проживания. По результатам подбора выводится рекомендация с перечнем подходящих санаториев сети. Также возможен самостоятельный выбор санатория в каталоге с фильтрацией по лечебному профилю и региону.",
  },
  {
    question: "2. Какие лечебные профили представлены в санаториях сети?",
    answer:
      "Санатории сети VitaResort специализируются на заболеваниях опорно-двигательного аппарата, дыхательной системы, нервной системы, органов пищеварения, сердечно-сосудистой системы, а также на реабилитации после перенесённых заболеваний. Полный перечень профилей указан в карточке каждого санатория.",
  },
  {
    question: "3. Что входит в стоимость путёвки?",
    answer:
      "В стоимость путёвки включены проживание в номере выбранной категории, питание по программе санатория, медицинские процедуры, предусмотренные лечебным профилем, а также доступ к инфраструктуре учреждения. Перечень процедур, входящих в стоимость, указан в карточке санатория. Дополнительные услуги оплачиваются отдельно.",
  },
  {
    question: "4. Нужно ли направление от врача для оформления путёвки?",
    answer:
      "Направление от врача не является обязательным для оформления заявки. Однако при наличии медицинских показаний и противопоказаний рекомендуется проконсультироваться с лечащим врачом до выбора санатория и программы лечения. Специалисты сети оказывают консультационную поддержку при подборе программы.",
  },
  {
    question: "5. Как оформить заявку на оздоровление?",
    answer:
      "Заявка оформляется через форму на странице «Контакты / Заявка». Необходимо указать контактные данные, выбрать санаторий и желаемые сроки пребывания. После отправки заявки сотрудник сети связывается с пользователем для уточнения деталей и подтверждения бронирования.",
  },
  {
    question: "6. Можно ли приехать в санаторий с семьёй или с детьми?",
    answer:
      "Санатории сети принимают гостей с членами семьи. Возможность размещения с детьми зависит от конкретного учреждения и категории номера. Информация о семейном размещении указана в карточке санатория. Для детей предусмотрены отдельные оздоровительные программы.",
  },
  {
    question: "7. Что делать при наличии противопоказаний?",
    answer:
      "При наличии противопоказаний к отдельным процедурам необходимо сообщить об этом при оформлении заявки или по прибытии в санаторий. Врач санатория скорректирует программу лечения с учётом индивидуальных показаний и ограничений.",
  },
  {
    question: "8. Можно ли изменить или отменить заявку?",
    answer:
      "Изменение или отмена заявки осуществляются по обращению в контактный центр сети. Условия изменения и отмены зависят от сроков и выбранного санатория. Контактные данные для обращения указаны в подвале сайта и на странице «Контакты / Заявка».",
  },
];

export function FaqSection() {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cleanup: (() => void) | undefined;

    import("jquery").then(({ default: $ }) => {
      if (!listRef.current) return;
      const $root = $(listRef.current);
      const $triggers = $root.find(".faq-question");

      $triggers.off("click.faq").on("click.faq", function () {
        const $btn = $(this);
        const $item = $btn.closest(".faq-item");
        const $answer = $item.find(".faq-answer");
        const isAlreadyOpen = $answer.is(":visible");

        // Закрываем все открытые вопросы (как в образце)
        $root.find(".faq-answer:visible").stop(true, true).slideUp(300);
        $root.find(".faq-item").removeClass("is-open");
        $triggers.removeClass("is-open").attr("aria-expanded", "false");

        // Если текущий был закрыт — плавно раскрываем
        if (!isAlreadyOpen) {
          $answer.stop(true, true).slideDown(300);
          $item.addClass("is-open");
          $btn.addClass("is-open").attr("aria-expanded", "true");
        }
      });

      cleanup = () => {
        $triggers.off("click.faq");
      };
    });

    return () => {
      cleanup?.();
    };
  }, []);

  return (
    <section className="section faq-section" aria-labelledby="faq-title">
      <div className="container">
        <div className="section-heading">
          <div className="faq-sect-name">
            <div className="section-kicker">Ответы на главные вопросы</div>
            <h2 id="faq-title">Часто задаваемые вопросы</h2>
          </div>
        </div>

        <div ref={listRef} className="faq-list">
          {faqItems.map((item, idx) => (
            <article key={item.question} className="faq-item">
              <h3 className="faq-heading">
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded="false"
                  aria-controls={`faq-answer-${idx}`}
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className="faq-chevron"
                    size={18}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              <div id={`faq-answer-${idx}`} className="faq-answer">
                <p>{item.answer}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
