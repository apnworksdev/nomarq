import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list';
import type { StructureResolver } from 'sanity/structure';

const singletonListItem = (
  S: Parameters<StructureResolver>[0],
  typeName: string,
  title: string,
) =>
  S.listItem()
    .title(title)
    .id(typeName)
    .child(S.document().schemaType(typeName).documentId(typeName).title(title));

export const structure: StructureResolver = (S, context) =>
  S.list()
    .title('Content')
    .items([
      singletonListItem(S, 'home', 'Home'),
      singletonListItem(S, 'about', 'About'),
      singletonListItem(S, 'footer', 'Footer'),
      S.listItem()
        .title('Legal')
        .child(
          S.list()
            .title('Legal')
            .items([
              singletonListItem(S, 'privacyPolicy', 'Privacy Policy'),
              singletonListItem(S, 'legalNotice', 'Legal Notice'),
              singletonListItem(S, 'cookiesPolicy', 'Cookies Policy'),
            ]),
        ),
      S.divider(),
      S.listItem()
        .title('Projects')
        .schemaType('project')
        .child(
          S.documentTypeList('project')
            .title('Projects')
            .defaultOrdering([{ field: 'year', direction: 'desc' }]),
        ),
      orderableDocumentListDeskItem({
        type: 'project',
        title: 'Projects Order',
        id: 'orderable-projects',
        createIntent: false,
        S,
        context,
      }),
      S.listItem()
        .title('Expanded Practice')
        .schemaType('journal')
        .child(
          S.documentTypeList('journal')
            .title('Expanded Practice')
            .defaultOrdering([{ field: 'year', direction: 'desc' }]),
        ),
      orderableDocumentListDeskItem({
        type: 'journal',
        title: 'Expanded Practice Order',
        id: 'orderable-journals',
        createIntent: false,
        S,
        context,
      }),
      S.divider(),
      S.listItem()
        .title('People')
        .child(
          S.documentTypeList('person')
            .title('People')
            .defaultOrdering([{ field: 'name', direction: 'asc' }]),
        ),
      S.listItem()
        .title('Uses')
        .child(
          S.documentTypeList('use')
            .title('Uses')
            .defaultOrdering([{ field: 'titleEn', direction: 'asc' }]),
        ),
      S.listItem()
        .title('Photographers')
        .child(
          S.documentTypeList('photographer')
            .title('Photographers')
            .defaultOrdering([{ field: 'name', direction: 'asc' }]),
        ),
      S.listItem()
        .title('Collaborators')
        .child(
          S.documentTypeList('collaborator')
            .title('Collaborators')
            .defaultOrdering([{ field: 'name', direction: 'asc' }]),
        ),
      S.listItem()
        .title('Expanded Practice Categories')
        .child(
          S.documentTypeList('journalCategory')
            .title('Expanded Practice Categories')
            .defaultOrdering([{ field: 'titleEn', direction: 'asc' }]),
        ),
    ]);
