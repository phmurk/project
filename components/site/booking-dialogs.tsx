"use client";

import {
  createContext,
  useContext,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { Dialog } from "@base-ui/react/dialog";
import { ArrowRight, Check, MapPin, Star, X } from "lucide-react";
import type { Resort } from "@/components/site/resort-card";

export type RequestOptions = {
  kind?: "booking" | "consultation";
  resortName?: string;
  programName?: string;
};

type ActiveModal =
  | {
      type: "request";
      kind: "booking" | "consultation";
      resortName?: string;
      programName?: string;
    }
  | { type: "resort"; resort: Resort }
  | { type: "program"; title: string; description: string };

type DialogActions = {
  openRequest: (options?: RequestOptions) => void;
  openResort: (resort: Resort) => void;
  openProgram: (program: { title: string; description: string }) => void;
};

const DialogActionsContext = createContext<DialogActions | null>(null);

export function useVitaResortDialogs() {
  const actions = useContext(DialogActionsContext);
  if (!actions)
    throw new Error("useVitaResortDialogs must be used inside BookingDialogs");
  return actions;
}

export function BookingDialogs({
  children,
  resorts,
}: {
  children: ReactNode;
  resorts: Resort[];
}) {
  const [activeModal, setActiveModal] = useState<ActiveModal | null>(null);
  const [submittedName, setSubmittedName] = useState("");

  const actions: DialogActions = {
    openRequest: (options = {}) => {
      setSubmittedName("");
      setActiveModal({
        type: "request",
        kind: options.kind ?? "booking",
        resortName: options.resortName,
        programName: options.programName,
      });
    },
    openResort: (resort) => setActiveModal({ type: "resort", resort }),
    openProgram: (program) => setActiveModal({ type: "program", ...program }),
  };

  const closeDialog = () => {
    setActiveModal(null);
    setSubmittedName("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setSubmittedName(String(formData.get("name") ?? "").trim());
  };

  const requestModal = activeModal?.type === "request" ? activeModal : null;
  const title =
    activeModal?.type === "resort"
      ? activeModal.resort.name
      : activeModal?.type === "program"
        ? activeModal.title
        : requestModal?.kind === "consultation"
          ? "Подберём отдых вместе"
          : "Заявка на отдых";
  const description =
    activeModal?.type === "resort"
      ? `${activeModal.resort.location} · ${activeModal.resort.region}`
      : activeModal?.type === "program"
        ? "Программа заботы от VitaResort"
        : requestModal?.kind === "consultation"
          ? "Оставьте контакты — команда VitaResort поможет сориентироваться."
          : "Расскажите немного о поездке, и мы поможем сориентироваться.";

  return (
    <DialogActionsContext.Provider value={actions}>
      {children}
      <Dialog.Root
        open={Boolean(activeModal)}
        onOpenChange={(open) => {
          if (!open) closeDialog();
        }}
      >
        <Dialog.Portal>
          <Dialog.Backdrop className="modal-backdrop" />
          <Dialog.Popup className="modal-panel">
            <div className="modal-heading">
              <div>
                <Dialog.Title className="modal-title">{title}</Dialog.Title>
                <Dialog.Description className="modal-description">
                  {description}
                </Dialog.Description>
              </div>
              <Dialog.Close className="modal-close" aria-label="Закрыть окно">
                <X aria-hidden="true" />
              </Dialog.Close>
            </div>

            {activeModal?.type === "resort" && (
              <div className="modal-resort-content">
                <img
                  className="modal-resort-image"
                  src={activeModal.resort.image}
                  alt={`Территория санатория «${activeModal.resort.name}»`}
                />
                <p>{activeModal.resort.description}</p>
                <div className="modal-facts">
                  <span>
                    <MapPin aria-hidden="true" />
                    {activeModal.resort.location}
                  </span>
                  <span>
                    <Star aria-hidden="true" />
                    {activeModal.resort.rating} / 5
                  </span>
                  <strong>
                    от{" "}
                    {Number(activeModal.resort.price).toLocaleString("ru-RU")}{" "}
                    BYN / ночь
                  </strong>
                </div>
                <button
                  className="button"
                  type="button"
                  onClick={() =>
                    actions.openRequest({
                      kind: "booking",
                      resortName: activeModal.resort.name,
                    })
                  }
                >
                  Оставить заявку <ArrowRight aria-hidden="true" size={16} />
                </button>
              </div>
            )}

            {activeModal?.type === "program" && (
              <div className="modal-program-content">
                <p>{activeModal.description}</p>
                <div className="program-includes">
                  <Check aria-hidden="true" />
                  <span>
                    Подберём курорт и формат отдыха под ваши пожелания.
                  </span>
                </div>
                <button
                  className="button"
                  type="button"
                  onClick={() =>
                    actions.openRequest({
                      kind: "booking",
                      programName: activeModal.title,
                    })
                  }
                >
                  Обсудить программу <ArrowRight aria-hidden="true" size={16} />
                </button>
              </div>
            )}

            {requestModal &&
              (submittedName ? (
                <div className="modal-success" role="status">
                  <span className="success-mark">
                    <Check aria-hidden="true" />
                  </span>
                  <h3>Спасибо, {submittedName}!</h3>
                  <p>
                    Демо-заявка оформлена. Для реальной отправки заявок нужно
                    подключить сервер или CRM.
                  </p>
                  <Dialog.Close className="button">Понятно</Dialog.Close>
                </div>
              ) : (
                <form
                  className="request-form"
                  key={`${requestModal.kind}-${requestModal.resortName ?? ""}-${requestModal.programName ?? ""}`}
                  onSubmit={handleSubmit}
                >
                  <label htmlFor="request-name">Ваше имя</label>
                  <input
                    id="request-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Например, Анна"
                    required
                    minLength={2}
                  />
                  <label htmlFor="request-phone">Телефон для связи</label>
                  <input
                    id="request-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="+375 (__) ___-__-__"
                    pattern="[+0-9()\s-]{10,20}"
                    title="Введите телефон из цифр и символов +, -, скобок"
                    required
                  />
                  <label htmlFor="request-resort">Санаторий</label>
                  <select
                    id="request-resort"
                    name="resort"
                    defaultValue={requestModal.resortName ?? ""}
                  >
                    <option value="">Пока не выбрал(а)</option>
                    {resorts.map((resort) => (
                      <option key={resort.id} value={resort.name}>
                        {resort.name} — {resort.location}
                      </option>
                    ))}
                  </select>
                  <label htmlFor="request-program">Что вас интересует?</label>
                  <select
                    id="request-program"
                    name="program"
                    defaultValue={requestModal.programName ?? ""}
                  >
                    <option value="">Помогите выбрать</option>
                    <option>Мягкая перезагрузка</option>
                    <option>Энергия движения</option>
                    <option>Сон и баланс</option>
                    <option>Море внутри</option>
                  </select>
                  <label htmlFor="request-message">
                    Комментарий <span>(необязательно)</span>
                  </label>
                  <textarea
                    id="request-message"
                    name="message"
                    rows={3}
                    placeholder="Даты, пожелания или вопрос"
                  />
                  <button className="button request-submit" type="submit">
                    Отправить заявку <ArrowRight aria-hidden="true" size={16} />
                  </button>
                  <p className="form-note">
                    Нажимая «Отправить», вы передаёте данные только для
                    демонстрации интерфейса.
                  </p>
                </form>
              ))}
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </DialogActionsContext.Provider>
  );
}
