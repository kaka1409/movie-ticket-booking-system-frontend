"use client";

import AdminFormModal from "@/app/(admin)/admin/components/shared/AdminFormModal";
import AdminFormField, {
  AdminCheckbox,
} from "@/app/(admin)/admin/components/shared/AdminFormField";
import { ADMIN_FIELD_GRID_CLASS, ADMIN_INPUT_CLASS } from "@/features/admin/constants";
import { createMovieFeaturedSchema } from "@/features/admin/schema/movies";
import { useAdminForm } from "@/features/admin/hooks/useAdminForm";
import { updateMovieAction } from "@/features/admin/actions/movies.action";
import type { AdminMovie, AdminMovieInput } from "@/features/admin/types";

interface FeaturedFormState {
  isFeatured: boolean;
  featuredLabel: string;
  featuredLabelVi: string;
  featuredDescription: string;
  featuredDescriptionVi: string;
  featuredFrom: string;
  featuredTo: string;
  featuredOrder: string;
}

const EMPTY_FORM: FeaturedFormState = {
  isFeatured: false,
  featuredLabel: "",
  featuredLabelVi: "",
  featuredDescription: "",
  featuredDescriptionVi: "",
  featuredFrom: "",
  featuredTo: "",
  featuredOrder: "",
};

function toFormState(movie: AdminMovie | null): FeaturedFormState {
  if (!movie) return EMPTY_FORM;

  return {
    isFeatured: movie.isFeatured,
    featuredLabel: movie.featuredLabel ?? "",
    featuredLabelVi: movie.featuredLabelVi ?? "",
    featuredDescription: movie.featuredDescription ?? "",
    featuredDescriptionVi: movie.featuredDescriptionVi ?? "",
    featuredFrom: movie.featuredFrom ?? "",
    featuredTo: movie.featuredTo ?? "",
    featuredOrder: movie.featuredOrder === undefined ? "" : String(movie.featuredOrder),
  };
}

/**
 * Featured-block editor opened from the row's star action. The movie row
 * already carries every featured field, so unlike the cast dialog there is
 * no fetch — the form seeds straight from the row and PATCHes only the
 * featured keys, leaving the rest of the movie untouched.
 */
export default function MovieFeaturedDialog({
  isOpen,
  movie,
  onClose,
}: {
  isOpen: boolean;
  movie: AdminMovie | null;
  onClose: () => void;
}) {
  const { values, fieldErrors, submitError, isPending, updateField, fillSample, submit } =
    useAdminForm({
      entity: movie,
      resetKey: `${isOpen}-${movie?.id ?? "new"}`,
      onSaved: onClose,
      toFormState,
      schema: (translate) => createMovieFeaturedSchema(translate),
      sample: () => ({ ...EMPTY_FORM, isFeatured: true, featuredOrder: "0" }),
      persist: ({ token, entity, data }) => {
        if (!entity) {
          return Promise.resolve({ success: false as const, error: "" });
        }

        const payload: AdminMovieInput = {
          isFeatured: data.isFeatured,
          featuredLabel: data.featuredLabel || null,
          featuredLabelVi: data.featuredLabelVi || null,
          featuredDescription: data.featuredDescription || null,
          featuredDescriptionVi: data.featuredDescriptionVi || null,
          featuredFrom: data.featuredFrom || null,
          featuredTo: data.featuredTo || null,
          ...(data.featuredOrder === "" ? {} : { featuredOrder: Number(data.featuredOrder) }),
        };

        return updateMovieAction(token, entity.slug, payload);
      },
    });

  return (
    <AdminFormModal
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={submit}
      titleKey="admin.movies.section_featured"
      descriptionKey="admin.movies.featured_dialog_desc"
      submitLabelKey="admin.common.save"
      error={submitError}
      isPending={isPending}
      size="lg"
      onFillSample={movie === null ? fillSample : undefined}
    >
      <AdminCheckbox
        labelKey="admin.movies.featured"
        hintKey="admin.movies.featured_hint"
        checked={values.isFeatured}
        onChange={(checked) => updateField("isFeatured", checked)}
        disabled={isPending}
      />

      <div className={ADMIN_FIELD_GRID_CLASS}>
        <AdminFormField labelKey="admin.movies.featured_label" error={fieldErrors.featuredLabel}>
          <input
            type="text"
            name="featuredLabel"
            value={values.featuredLabel}
            onChange={(event) => updateField("featuredLabel", event.target.value)}
            className={ADMIN_INPUT_CLASS}
          />
        </AdminFormField>

        <AdminFormField
          labelKey="admin.movies.featured_label_vi"
          error={fieldErrors.featuredLabelVi}
        >
          <input
            type="text"
            name="featuredLabelVi"
            value={values.featuredLabelVi}
            onChange={(event) => updateField("featuredLabelVi", event.target.value)}
            className={ADMIN_INPUT_CLASS}
          />
        </AdminFormField>

        <AdminFormField
          labelKey="admin.movies.featured_description"
          error={fieldErrors.featuredDescription}
        >
          <input
            type="text"
            name="featuredDescription"
            value={values.featuredDescription}
            onChange={(event) => updateField("featuredDescription", event.target.value)}
            className={ADMIN_INPUT_CLASS}
          />
        </AdminFormField>

        <AdminFormField
          labelKey="admin.movies.featured_description_vi"
          error={fieldErrors.featuredDescriptionVi}
        >
          <input
            type="text"
            name="featuredDescriptionVi"
            value={values.featuredDescriptionVi}
            onChange={(event) => updateField("featuredDescriptionVi", event.target.value)}
            className={ADMIN_INPUT_CLASS}
          />
        </AdminFormField>

        <AdminFormField labelKey="admin.movies.featured_from" error={fieldErrors.featuredFrom}>
          <input
            type="date"
            name="featuredFrom"
            value={values.featuredFrom}
            onChange={(event) => updateField("featuredFrom", event.target.value)}
            className={ADMIN_INPUT_CLASS}
          />
        </AdminFormField>

        <AdminFormField labelKey="admin.movies.featured_to" error={fieldErrors.featuredTo}>
          <input
            type="date"
            name="featuredTo"
            value={values.featuredTo}
            onChange={(event) => updateField("featuredTo", event.target.value)}
            className={ADMIN_INPUT_CLASS}
          />
        </AdminFormField>

        <AdminFormField labelKey="admin.movies.featured_order" error={fieldErrors.featuredOrder}>
          <input
            type="number"
            name="featuredOrder"
            min={0}
            value={values.featuredOrder}
            onChange={(event) => updateField("featuredOrder", event.target.value)}
            className={ADMIN_INPUT_CLASS}
          />
        </AdminFormField>
      </div>
    </AdminFormModal>
  );
}
