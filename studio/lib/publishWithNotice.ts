import { useToast } from '@sanity/ui';
import type { DocumentActionComponent, DocumentActionProps } from 'sanity';

/**
 * Wraps the Publish action: after publishing, remind editors that the live site
 * only changes when they press "Publicar web", and only once they're done.
 */
export function publishWithNotice(publish: DocumentActionComponent): DocumentActionComponent {
  const PublishWithNotice: DocumentActionComponent = (props: DocumentActionProps) => {
    const result = publish(props);
    const toast = useToast();

    if (!result) {
      return result;
    }

    return {
      ...result,
      onHandle: () => {
        result.onHandle?.();
        toast.push({
          status: 'info',
          duration: 9000,
          closable: true,
          title: 'Publicado en Sanity',
          description:
            'Todavía no sale en la web. Cuando termines todos los cambios, ve a «Publicar web» (arriba) y pulsa el botón una sola vez.',
        });
      },
    };
  };

  PublishWithNotice.action = publish.action;
  PublishWithNotice.displayName = 'PublishWithNotice';
  return PublishWithNotice;
}
