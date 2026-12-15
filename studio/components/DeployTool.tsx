import { RocketIcon } from '@sanity/icons';
import { Box, Button, Card, Container, Dialog, Flex, Heading, Stack, Text } from '@sanity/ui';
import { useEffect, useState } from 'react';
import { definePlugin } from 'sanity';

import { DEPLOY_TOOL_NAME, liveSiteUrl, netlifyBuildHook, netlifySiteId, previewSiteUrl } from '../lib/site';

const STATUS_REFRESH_MS = 10_000;

function DeployStatusBadge() {
  const [tick, setTick] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setTick(Date.now()), STATUS_REFRESH_MS);
    return () => window.clearInterval(id);
  }, []);

  if (!netlifySiteId) {
    return null;
  }

  return (
    <Stack space={3}>
      <Text size={1} weight="semibold">
        Estado del último deploy
      </Text>
      <Box>
        <img
          alt="Estado del deploy en Netlify"
          src={`https://api.netlify.com/api/v1/badges/${netlifySiteId}/deploy-status?t=${tick}`}
        />
      </Box>
      <Text size={1} muted>
        «Building» significa que se está publicando (tarda 1–3 minutos). «Success» significa
        que la web ya está actualizada.
      </Text>
    </Stack>
  );
}

function DeployTool() {
  const [confirming, setConfirming] = useState(false);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function deploy() {
    setConfirming(false);
    setState('sending');
    try {
      // Netlify build hooks don't answer CORS requests; "no-cors" still triggers the build.
      await fetch(`${netlifyBuildHook}?trigger_title=${encodeURIComponent('Deploy desde Sanity')}`, {
        method: 'POST',
        mode: 'no-cors',
      });
      setState('sent');
    } catch {
      setState('error');
    }
  }

  return (
    <Container width={1} padding={4} paddingTop={5}>
      <Stack space={5}>
        <Heading as="h1" size={3}>
          Publicar cambios en la web
        </Heading>

        <Card padding={4} radius={2} tone="caution" border>
          <Stack space={4}>
            <Text weight="semibold">No hace falta pulsar este botón cada vez que publicas.</Text>
            <Text size={1}>
              Los cambios que publicas en Sanity no aparecen en la web hasta que pulsas este botón.
              Púlsalo solo cuando hayas terminado todos los cambios y el contenido esté listo:
              el botón actualiza la web entera de una vez.
            </Text>
            <Text size={1}>
              Mientras editas, revisa cómo queda en la{' '}
              {previewSiteUrl ? (
                <a href={previewSiteUrl} target="_blank" rel="noreferrer">
                  web de preview
                </a>
              ) : (
                'web de preview'
              )}
              , que muestra al momento también lo que aún no está publicado.
            </Text>
          </Stack>
        </Card>

        {netlifyBuildHook ? (
          <Stack space={3}>
            <Flex>
              <Button
                icon={RocketIcon}
                text={state === 'sending' ? 'Enviando…' : 'Publicar cambios en la web'}
                tone="primary"
                fontSize={2}
                padding={4}
                disabled={state === 'sending'}
                onClick={() => setConfirming(true)}
              />
            </Flex>
            {state === 'sent' && (
              <Card padding={3} radius={2} tone="positive">
                <Text size={1}>
                  Hecho. La web se está actualizando; en 1–3 minutos estará lista
                  {liveSiteUrl ? (
                    <>
                      {' '}en{' '}
                      <a href={liveSiteUrl} target="_blank" rel="noreferrer">
                        {liveSiteUrl.replace(/^https?:\/\//, '')}
                      </a>
                    </>
                  ) : null}
                  . No hace falta volver a pulsar.
                </Text>
              </Card>
            )}
            {state === 'error' && (
              <Card padding={3} radius={2} tone="critical">
                <Text size={1}>No se ha podido enviar. Revisa la conexión y vuelve a intentarlo.</Text>
              </Card>
            )}
          </Stack>
        ) : (
          <Card padding={3} radius={2} tone="critical">
            <Text size={1}>
              Falta configurar SANITY_STUDIO_NETLIFY_BUILD_HOOK en studio/.env (y volver a desplegar el
              Studio).
            </Text>
          </Card>
        )}

        <DeployStatusBadge />
      </Stack>

      {confirming && (
        <Dialog
          id="confirm-deploy"
          header="¿Publicar los cambios en la web?"
          onClose={() => setConfirming(false)}
          width={1}
          footer={
            <Flex gap={2} justify="flex-end" padding={3}>
              <Button mode="ghost" text="Todavía no" onClick={() => setConfirming(false)} />
              <Button tone="primary" text="Sí, publicar" onClick={deploy} />
            </Flex>
          }
        >
          <Box padding={4}>
            <Text size={1}>
              Saldrá en la web todo lo que esté publicado en Sanity ahora mismo. Lo que siga como
              borrador no saldrá.
            </Text>
          </Box>
        </Dialog>
      )}
    </Container>
  );
}

/** Studio tab with the button that rebuilds the live site on Netlify. */
export const deployTool = definePlugin({
  name: 'nomarq-deploy-tool',
  tools: [
    {
      name: DEPLOY_TOOL_NAME,
      title: 'Publicar web',
      icon: RocketIcon,
      component: DeployTool,
    },
  ],
});
