"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Trash2, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useLocale } from "@/contexts/LocaleContext";
import { useToast } from "@/contexts/ToastContext";
import Badge from "@/components/ui/Badge";
import AdminButton from "@/app/(admin)/admin/components/shared/AdminButton";
import AdminDeleteDialog from "@/app/(admin)/admin/components/shared/AdminDeleteDialog";
import {
  getAdminShowtimeSeatsAction,
  deleteShowtimeAction,
} from "@/features/admin/actions/showtimes.action";
import { getRoomDisplayName } from "@/libs/utils";
import type { AdminScheduleSlot, AdminShowtimeSeats } from "@/features/admin/types";

const SEAT_COLORS: Record<string, string> = {
  free: "border-(--color-border) bg-(--color-surface-2) text-(--color-text-muted)",
  held: "border-(--color-gold)/60 bg-(--color-gold)/15 text-(--color-gold)",
  booked: "border-(--color-danger)/50 bg-(--color-danger)/20 text-(--color-danger)",
  checked_in: "border-(--color-success)/60 bg-(--color-success)/25 text-(--color-success)",
};

/** Right-side ops drawer: slot facts + a lazily fetched read-only seat map. */
export default function ShowtimeDetailDrawer({
  slot,
  roomName,
  roomNameVi,
  cinemaName,
  onClose,
  onEdit,
}: {
  slot: AdminScheduleSlot;
  roomName: string;
  roomNameVi: string | null;
  cinemaName: string;
  onClose: () => void;
  onEdit: () => void;
}) {
  const { translate, locale } = useLocale();
  const roomDisplayName = getRoomDisplayName({ name: roomName, nameVi: roomNameVi }, locale);
  const { token } = useAuth();
  const { notify } = useToast();
  const router = useRouter();

  const [seats, setSeats] = useState<AdminShowtimeSeats | null>(null);
  const [seatsError, setSeatsError] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (!token) return;
    getAdminShowtimeSeatsAction(token, slot.id).then((result) => {
      if (cancelled) return;
      if (result.success) setSeats(result.data);
      else setSeatsError(true);
    });
    return () => {
      cancelled = true;
    };
  }, [slot.id, token]);

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/60" onClick={onClose}>
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-(--color-border) bg-(--color-surface)"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-3 border-b border-(--color-border) p-4">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold text-(--color-text-primary)">
              {slot.movie.title}
            </h3>
            <p className="mt-0.5 text-[11px] text-(--color-text-muted)">
              {slot.startTime}–{slot.endTime} · {cinemaName} · {roomDisplayName} · {slot.format}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={translate("admin.common.close")}
            className="rounded-lg p-1.5 text-(--color-text-muted) hover:bg-(--color-surface-2)"
          >
            <X size={16} aria-hidden />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="mb-3 flex flex-wrap gap-2 text-[11px]">
            <Badge variant="neutral" size="xs">
              {translate("admin.showtimes.booked_label")} {slot.bookedSeats}
            </Badge>
            <Badge variant="neutral" size="xs">
              {translate("admin.showtimes.held_label")} {slot.heldSeats}
            </Badge>
            <Badge variant="neutral" size="xs">
              {translate("admin.showtimes.total_label")} {slot.totalSeats}
            </Badge>
          </div>

          <h4 className="mb-2 text-[11px] font-bold tracking-wider text-(--color-text-muted) uppercase">
            {translate("admin.showtimes.seat_map")}
          </h4>

          {!seats && !seatsError && (
            <div className="space-y-2" aria-hidden>
              {Array.from({ length: 8 }).map((_, rowIndex) => (
                <div
                  key={rowIndex}
                  className="h-7 animate-pulse rounded-lg bg-(--color-surface-2)"
                />
              ))}
            </div>
          )}
          {seatsError && (
            <p className="text-[12px] text-(--color-text-muted)">
              {translate("admin.common.load_failed")}
            </p>
          )}
          {seats && (
            <div className="space-y-1.5">
              {seats.rows.map((row) => {
                // Gap-preserving layouts carry the room's grid width: seat
                // numbers ARE columns, so unpainted positions render as ghost
                // tracks. The aisle splits the grid at ceil(columns/2) exactly
                // like SeatGrid/RoomSeatDiagram so every screen lines up.
                // Legacy rooms keep the packed row.
                const columnCount = seats.seatColumnCount;
                const hasGrid =
                  typeof columnCount === "number" &&
                  Number.isInteger(columnCount) &&
                  columnCount > 0;
                const aisleAfter = hasGrid ? Math.ceil(columnCount / 2) : 0;

                const renderSeat = (seat: (typeof row.seats)[number]) => (
                  <span
                    key={seat.id}
                    title={`${seat.label} · ${seat.status}`}
                    className={`flex h-6 w-6 items-center justify-center rounded border text-[9px] font-bold ${SEAT_COLORS[seat.status]}`}
                  >
                    {seat.seatNumber}
                  </span>
                );

                const renderGridHalf = (
                  halfSeats: typeof row.seats,
                  span: number,
                  colBase: number,
                ) => {
                  const covered = new Set(halfSeats.map((seat) => seat.seatNumber - colBase));
                  const ghosts = Array.from({ length: span }, (_, index) => index + 1).filter(
                    (track) => !covered.has(track),
                  );
                  return (
                    <div
                      className="grid"
                      style={{
                        gridTemplateColumns: `repeat(${span}, 24px)`,
                        columnGap: "4px",
                      }}
                    >
                      {halfSeats.map((seat) => (
                        <span
                          key={seat.id}
                          title={`${seat.label} · ${seat.status}`}
                          style={{ gridColumn: seat.seatNumber - colBase }}
                        >
                          {renderSeat(seat)}
                        </span>
                      ))}
                      {ghosts.map((track) => (
                        <span
                          key={`gap-${track}`}
                          aria-hidden
                          style={{ gridColumn: track }}
                          className="flex h-6 w-6 items-center justify-center rounded border border-dashed border-(--color-border)/60 text-[8px] font-bold text-(--color-text-muted)/50"
                        >
                          {track + colBase}
                        </span>
                      ))}
                    </div>
                  );
                };

                return (
                  <div key={row.label} className="flex items-center gap-1.5">
                    <span className="w-6 shrink-0 text-center text-[10px] font-bold text-(--color-text-muted)">
                      {row.label}
                    </span>
                    <div className="min-w-0 flex-1 overflow-x-auto">
                      {hasGrid ? (
                        <div className="flex w-max items-center">
                          {renderGridHalf(
                            row.seats.filter((seat) => seat.seatNumber <= aisleAfter),
                            aisleAfter,
                            0,
                          )}
                          <div className="w-2 shrink-0" />
                          {renderGridHalf(
                            row.seats.filter((seat) => seat.seatNumber > aisleAfter),
                            columnCount - aisleAfter,
                            aisleAfter,
                          )}
                        </div>
                      ) : (
                        <div className="flex flex-wrap gap-1">
                          {row.seats.map((seat) => (
                            <span
                              key={seat.id}
                              title={`${seat.label} · ${seat.status}`}
                              className={`flex h-6 w-6 items-center justify-center rounded border text-[9px] font-bold ${SEAT_COLORS[seat.status]}`}
                            >
                              {seat.seatNumber}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              <div className="mt-3 flex flex-wrap gap-3 text-[10px] text-(--color-text-muted)">
                {(["free", "held", "booked", "checked_in"] as const).map((status) => (
                  <span key={status} className="flex items-center gap-1">
                    <span
                      className={`inline-block h-2.5 w-2.5 rounded-sm ${SEAT_COLORS[status].split(" ")[1]}`}
                    />
                    {translate(`admin.showtimes.seat_${status}`)}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <footer className="flex items-center justify-end gap-2 border-t border-(--color-border) p-4">
          <AdminButton
            size="md"
            variant="ghost"
            icon={Trash2}
            label={translate("admin.common.delete")}
            onClick={() => setIsDeleteOpen(true)}
          />
          <AdminButton size="md" variant="primary" icon={Pencil} onClick={onEdit}>
            {translate("admin.common.edit")}
          </AdminButton>
        </footer>
      </aside>

      <AdminDeleteDialog
        isOpen={isDeleteOpen}
        entityName={`${slot.startTime} · ${slot.movie.title} · ${roomDisplayName}`}
        onClose={() => setIsDeleteOpen(false)}
        onDelete={() =>
          token
            ? deleteShowtimeAction(token, slot.id)
            : Promise.resolve({ success: false, error: translate("admin.common.load_failed") })
        }
        onDeleted={(message) => {
          setIsDeleteOpen(false);
          notify(message, { variant: "success" });
          onClose();
          router.refresh();
        }}
      />
    </div>
  );
}
